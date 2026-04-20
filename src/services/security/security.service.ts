import { securityApi } from "./security.api";

export const loginUser = async (payload: any) => {
  const data = await securityApi.login(payload);
  if (!data.isSuccess) {
    throw new Error("Invalid credentials");
  }

  if (data.token) {
    localStorage.setItem("token", data.token);
  }

  return data;
};