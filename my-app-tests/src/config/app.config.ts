import type { AppConfig } from '../types';

export const appConfig: AppConfig = {
  baseURL: process.env.BASE_URL || 'https://myapp.example.com',
  loginURL: process.env.LOGIN_URL || 'https://myapp.example.com/login',
  
  roles: {
    admin: {
      name: 'admin',
      credentials: {
        email: process.env.ADMIN_EMAIL || 'admin@example.com',
        password: process.env.ADMIN_PASSWORD || 'admin123',
      },
      permissions: [
        'read:all',
        'write:all',
        'delete:all',
        'manage:users',
        'manage:settings',
        'view:analytics',
      ],
      storageState: '.auth/admin-state.json',
    },
    
    user: {
      name: 'user',
      credentials: {
        email: process.env.USER_EMAIL || 'user@example.com',
        password: process.env.USER_PASSWORD || 'user123',
      },
      permissions: [
        'read:own',
        'write:own',
        'view:dashboard',
      ],
      storageState: '.auth/user-state.json',
    },
    
    public: {
      name: 'public',
      credentials: {
        email: '',
        password: '',
      },
      permissions: [
        'view:public',
        'register',
        'login',
      ],
    },
  },
  
  timeouts: {
    default: 10000,
    navigation: 30000,
    element: 5000,
  },
};