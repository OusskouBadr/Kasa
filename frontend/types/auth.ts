export type AuthState = {
  error: string;
};

export type LoginData = {
  email: string;
  password: string;
};

export type RegisterData = LoginData & {
  name: string;
};

export type AuthUser = {
  id: number;
  name: string;
  email: string;
  picture: string | null;
  role: "client" | "owner" | "admin";
};

export type AuthResponse = {
  token: string;
  user: AuthUser;
};