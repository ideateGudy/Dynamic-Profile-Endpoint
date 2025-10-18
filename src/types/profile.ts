
export interface UserInfo {
  email: string;
  name: string;
  stack: string;
};

export type ProfileResponse = {
  status: string;
  user: UserInfo;
  timestamp: string;
  fact: string;
};