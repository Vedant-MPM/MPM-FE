export interface LoginRequest {
  Email: string;
  Password: string;
  RememberMe: boolean;
  user_name: string;
  TimeDifference : number;
  TimeZoneId : string;
}

export interface LoginResponse {
  isSuccess: boolean;
  IsTwoFactorEnabled: boolean;
  token?: string;
}