import { securityClient } from "../../config/apiClient";
import { type LoginRequest,type LoginResponse } from "./security.types";
import { getTimezoneInfo } from "../../utils/timeZone";

export const securityApi = {
  login: (payload: LoginRequest): Promise<LoginResponse> => {
    const { timeDiff, timeZone } = getTimezoneInfo();
    return securityClient.post<LoginRequest, LoginResponse>('/login', {
      ...payload,
      TimeDifference: timeDiff,
      TimeZoneId: timeZone,
    });
  },
};