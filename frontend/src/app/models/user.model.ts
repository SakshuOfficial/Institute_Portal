export interface User {
  id?: number;
  userName: string;
  email: string;
  mobileNo: string;
  roleId: number;
  gender: string;
  city: string;
  state: string;
  dob: Date;
  doj: Date;
  address: string;
  password?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data?: {
    user: User;
    token: string;
  };
}