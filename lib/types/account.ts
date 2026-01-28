export type UserRole = "USER" | "GUEST" | "ADMIN";

export interface Account {
  id: string;
  password: string;
  nickName: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
  seq: number;
}

export interface LoginRequest {
  id: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}

export interface SignupRequest {
  id: string;
  password: string;
  nickname: string;
  role: UserRole;
}

export interface MembersResponse {
  list: Account[];
}

export interface MemberEditRequest {
  nickname?: string;
  password?: string;
}
