import z from "zod";

const passwordRegex = /^(?=.*[a-zA-Z])(?=.*[0-9])(?=.*[^a-zA-Z0-9]).*$/;
const passwordErrorMsg = "영문, 숫자, 특수문자를 모두 포함해주세요.";

const userIdRule = z.string().min(1, "아이디를 입력해주세요.");
const nickNameRule = z.string().min(1, "닉네임을 입력해주세요.");
const passwordRule = z
  .string()
  .min(6, "비밀번호는 최소 6자 이상이어야 합니다.")
  .regex(passwordRegex, passwordErrorMsg);

// 비밀번호 일치 검증
const validateConfirmPassword = (
  password?: string,
  confirmPassword?: string
) => {
  if (!password) return true;
  return password === confirmPassword;
};

/* 스키마 정의 */

export const signupSchema = z
  .object({
    id: userIdRule,
    nickName: nickNameRule,
    password: passwordRule,
    confirmPassword: z.string().min(1, "비밀번호 확인을 입력해주세요."),
    role: z.enum(["USER", "GUEST", "ADMIN"]),
  })
  .refine(
    (data) => validateConfirmPassword(data.password, data.confirmPassword),
    {
      message: "비밀번호가 일치하지 않습니다.",
      path: ["confirmPassword"],
    }
  );

export const loginSchema = z.object({
  id: userIdRule,
  password: z.string().min(1, "비밀번호를 입력해주세요."),
});

export const editMemberSchema = z
  .object({
    nickName: nickNameRule,
    password: passwordRule.or(z.literal("")),
    confirmPassword: z.string().or(z.literal("")),
  })
  .refine(
    (data) => validateConfirmPassword(data.password, data.confirmPassword),
    {
      message: "비밀번호가 일치하지 않습니다.",
      path: ["confirmPassword"],
    }
  );

/* 타입추출 */

export type SignupFormValues = z.infer<typeof signupSchema>;
export type LoginFormValues = z.infer<typeof loginSchema>;
export type EditMemberValues = z.infer<typeof editMemberSchema>;
