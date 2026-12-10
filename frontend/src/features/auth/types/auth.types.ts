export interface LoginRequest {
  identifier: string;
  password: string;
}

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  role: "BEEKEEPER" | "ADMIN";
}

export interface LoginResponse {
  message: string;
  token: string;
  user: AuthUser;
}
