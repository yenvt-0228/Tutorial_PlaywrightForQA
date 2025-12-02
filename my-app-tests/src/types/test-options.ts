import type { PlaywrightTestOptions, Page } from '@playwright/test';
import type { LoginPage } from '../pages/login.page';
import type { DashboardPage } from '../pages/dashboard.page';

export type UserRole = 'admin' | 'user' | 'public';

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface UserRoleConfig {
  name: UserRole;
  credentials: AuthCredentials;
  permissions: string[];
  storageState?: string;
}

export interface TestOptions {
  // Page object fixtures
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  
  // Authentication fixtures
  authenticatedAdmin: Page;
  authenticatedUser: Page;
  
  // Configuration fixtures
  appConfig: AppConfig;
  testData: TestData;
  
  // Role configuration
  userRole?: UserRole;
}

export interface PageObject {
  goto(): Promise<void>;
  isLoaded(): Promise<boolean>;
}

export interface AppConfig {
  baseURL: string;
  loginURL: string;
  roles: Record<UserRole, UserRoleConfig>;
  timeouts: {
    default: number;
    navigation: number;
    element: number;
  };
}

export interface TestData {
  users: Record<UserRole, AuthCredentials>;
  testData: {
    validEmails: string[];
    invalidEmails: string[];
    passwords: {
      valid: string[];
      invalid: string[];
    };
  };
}