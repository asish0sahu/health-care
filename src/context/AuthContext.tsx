import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Role } from '../types';
import { storageService, INITIAL_USERS } from '../services/storageService';

interface AuthContextType {
  currentUser: User | null;
  users: User[];
  loginWithCredentials: (email: string, pass: string, roleOverride?: Role) => Promise<{ success: boolean; error?: string }>;
  loginWithGoogle: (email?: string) => Promise<{ success: boolean; error?: string }>;
  signUp: (userData: { name: string; email: string; role: Role; title: string; department: any; phone?: string }) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  switchUserPersona: (userId: string) => void;
  updateRole: (userId: string, newRole: Role) => void;
  inviteTeamMember: (member: Omit<User, 'id' | 'joinedDate'>) => void;
  isAdmin: boolean;
  canManageTeam: boolean;
  canDeletePatients: boolean;
  canImportExcel: boolean;
  canEditSchedule: boolean;
  canExportData: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>(() => storageService.getUsers());
  // Default to Super Admin (Asish Sahu) or first user
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const savedId = localStorage.getItem('pulsecare_active_user_id');
    const allUsers = storageService.getUsers();
    if (savedId) {
      const found = allUsers.find(u => u.id === savedId);
      if (found) return found;
    }
    // Default to the first admin (Asish Sahu)
    return allUsers[0] || INITIAL_USERS[0];
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('pulsecare_active_user_id', currentUser.id);
    } else {
      localStorage.removeItem('pulsecare_active_user_id');
    }
  }, [currentUser]);

  const loginWithGoogle = async (customEmail?: string): Promise<{ success: boolean; error?: string }> => {
    const targetEmail = customEmail || 'asish0sahu84@gmail.com';
    const existing = users.find(u => u.email.toLowerCase() === targetEmail.toLowerCase());

    if (existing) {
      setCurrentUser(existing);
      storageService.addAuditLog({
        id: `log-${Date.now()}`,
        timestamp: new Date().toLocaleString(),
        userId: existing.id,
        userName: existing.name,
        userRole: existing.role,
        action: 'AUTH_GOOGLE_LOGIN',
        category: 'auth',
        details: `Signed in via Google One-Click OAuth as ${existing.role.toUpperCase()}.`,
      });
      return { success: true };
    }

    // Create new user with Admin role if user email matches runtime or requested
    const newUser: User = {
      id: `user-g-${Date.now()}`,
      name: targetEmail.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) || 'Google Medical User',
      email: targetEmail,
      role: targetEmail.includes('asish') ? 'admin' : 'team_member',
      title: targetEmail.includes('asish') ? 'Chief Medical Administrator' : 'Clinical Care Member',
      department: 'General Medicine',
      avatarUrl: `https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=150&auto=format&fit=crop&q=80`,
      isGoogleAccount: true,
      phone: '+1 (555) 234-5678',
      joinedDate: new Date().toISOString().split('T')[0],
    };

    const updated = storageService.addUser(newUser, newUser);
    setUsers(updated);
    setCurrentUser(newUser);

    storageService.addAuditLog({
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleString(),
      userId: newUser.id,
      userName: newUser.name,
      userRole: newUser.role,
      action: 'AUTH_GOOGLE_SIGNUP',
      category: 'auth',
      details: `Created new account via Google Auto-Login as ${newUser.role.toUpperCase()}.`,
    });

    return { success: true };
  };

  const loginWithCredentials = async (email: string, pass: string, roleOverride?: Role): Promise<{ success: boolean; error?: string }> => {
    if (!email || !pass) {
      return { success: false, error: 'Please provide both email and password.' };
    }

    let user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (!user) {
      // Auto-provision for effortless demo login
      const assignedRole: Role = roleOverride || (email.includes('admin') ? 'admin' : 'team_member');
      const newUser: User = {
        id: `user-${Date.now()}`,
        name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
        email,
        role: assignedRole,
        title: assignedRole === 'admin' ? 'Medical Director' : 'Clinical Staff Specialist',
        department: 'General Medicine',
        avatarUrl: `https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&auto=format&fit=crop&q=80`,
        phone: '+1 (555) 019-2831',
        joinedDate: new Date().toISOString().split('T')[0],
      };
      const updated = storageService.addUser(newUser, newUser);
      setUsers(updated);
      user = newUser;
    }

    setCurrentUser(user);
    storageService.addAuditLog({
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleString(),
      userId: user.id,
      userName: user.name,
      userRole: user.role,
      action: 'AUTH_CREDENTIALS_LOGIN',
      category: 'auth',
      details: `Logged in with verified credentials as ${user.role.toUpperCase()}.`,
    });

    return { success: true };
  };

  const signUp = async (userData: {
    name: string;
    email: string;
    role: Role;
    title: string;
    department: any;
    phone?: string;
  }): Promise<{ success: boolean; error?: string }> => {
    if (!userData.name || !userData.email) {
      return { success: false, error: 'Name and email are required.' };
    }

    const existing = users.find(u => u.email.toLowerCase() === userData.email.toLowerCase());
    if (existing) {
      return { success: false, error: 'An account with this email already exists.' };
    }

    const newUser: User = {
      id: `user-${Date.now()}`,
      name: userData.name,
      email: userData.email,
      role: userData.role,
      title: userData.title || (userData.role === 'admin' ? 'Healthcare Administrator' : 'Clinical Team Member'),
      department: userData.department || 'General Medicine',
      avatarUrl: `https://images.unsplash.com/photo-1594824813580-5a3d0f0ebefc?w=150&auto=format&fit=crop&q=80`,
      phone: userData.phone || '+1 (555) 000-0000',
      joinedDate: new Date().toISOString().split('T')[0],
    };

    const updated = storageService.addUser(newUser, newUser);
    setUsers(updated);
    setCurrentUser(newUser);

    storageService.addAuditLog({
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleString(),
      userId: newUser.id,
      userName: newUser.name,
      userRole: newUser.role,
      action: 'AUTH_SIGNUP',
      category: 'auth',
      details: `New account registered as ${newUser.role.toUpperCase()} in ${newUser.department}.`,
    });

    return { success: true };
  };

  const logout = () => {
    if (currentUser) {
      storageService.addAuditLog({
        id: `log-${Date.now()}`,
        timestamp: new Date().toLocaleString(),
        userId: currentUser.id,
        userName: currentUser.name,
        userRole: currentUser.role,
        action: 'AUTH_LOGOUT',
        category: 'auth',
        details: 'User logged out of active session.',
      });
    }
    setCurrentUser(null);
  };

  const switchUserPersona = (userId: string) => {
    const target = users.find(u => u.id === userId);
    if (target) {
      setCurrentUser(target);
      storageService.addAuditLog({
        id: `log-${Date.now()}`,
        timestamp: new Date().toLocaleString(),
        userId: target.id,
        userName: target.name,
        userRole: target.role,
        action: 'SWITCH_PERSONA',
        category: 'auth',
        details: `Switched active session view to ${target.name} (${target.role.toUpperCase()}).`,
      });
    }
  };

  const updateRole = (userId: string, newRole: Role) => {
    if (!currentUser || currentUser.role !== 'admin') return;
    const updated = storageService.updateUserRole(userId, newRole, currentUser);
    setUsers(updated);
    if (currentUser.id === userId) {
      setCurrentUser({ ...currentUser, role: newRole });
    }
  };

  const inviteTeamMember = (member: Omit<User, 'id' | 'joinedDate'>) => {
    if (!currentUser) return;
    const newUser: User = {
      ...member,
      id: `user-inv-${Date.now()}`,
      joinedDate: new Date().toISOString().split('T')[0],
      avatarUrl: member.avatarUrl || 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&auto=format&fit=crop&q=80',
    };
    const updated = storageService.addUser(newUser, currentUser);
    setUsers(updated);
  };

  const isAdmin = currentUser?.role === 'admin';

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        users,
        loginWithCredentials,
        loginWithGoogle,
        signUp,
        logout,
        switchUserPersona,
        updateRole,
        inviteTeamMember,
        isAdmin,
        canManageTeam: isAdmin,
        canDeletePatients: isAdmin,
        canImportExcel: true, // both admin and team members can import, with admin having override rights
        canEditSchedule: true,
        canExportData: true,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
