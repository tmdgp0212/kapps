import { getToken } from "../token";
import { api, ApiError } from "./client";
import type {
  Account,
  LoginRequest,
  LoginResponse,
  SignupRequest,
  MembersResponse,
  MemberEditRequest,
} from "@/lib/types/account";

export const accountApi = {
  // 회원가입
  signup: async (data: SignupRequest): Promise<void> => {
    return api.post<void>("/v1/account", data);
  },

  // 닉네임 중복체크
  checkNickname: async (nickname: string): Promise<null> => {
    return api.get(
      `/v1/account/check-nickname?nickname=${encodeURIComponent(nickname)}`
    );
  },

  // 로그인
  login: async (data: LoginRequest): Promise<LoginResponse> => {
    const token = getToken();
    const headers: HeadersInit = {
      "Content-Type": "application/json",
    };

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(
      `/v1/account/login?id=${encodeURIComponent(
        data.id
      )}&password=${encodeURIComponent(data.password)}`,
      {
        method: "GET",
        headers,
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new ApiError(
        response.status,
        errorData.message || `HTTP error! status: ${response.status}`,
        errorData
      );
    }

    const authHeader = response.headers.get("Authorization");
    const tokenFromHeader = authHeader?.replace(/^Bearer\s+/i, "") || "";

    return { token: tokenFromHeader };
  },

  // 회원 목록 조회
  getAccountList: async (): Promise<MembersResponse> => {
    return api.get<MembersResponse>("/v1/account/list");
  },

  // 내 정보 조회
  getAccount: async (id: string): Promise<Account> => {
    return api.get<Account>(`/v1/account/${id}`);
  },

  // 내 정보 수정
  updateAccount: async (
    id: number,
    data: MemberEditRequest
  ): Promise<Account> => {
    return api.patch<Account>(`/v1/account/${id}`, data);
  },

  // 회원 탈퇴
  deleteAccount: async (id: number): Promise<void> => {
    return api.delete<void>(`/v1/account/${id}`);
  },
};
