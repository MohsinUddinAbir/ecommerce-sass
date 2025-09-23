import type { ISession } from "@/types";

class TokenService {
  getToken(): string | null {
    try {
      const value = localStorage.getItem("ssl_session");
      if (value) {
        const session = JSON.parse(value);
        return session.token as string;
      }
      return null;
    } catch (error: any) {
      if (typeof window !== "undefined") {
        console.error(error);
      }
      return null;
    }
  }

  setSession(session: ISession) {
    try {
      const data = JSON.stringify(session);
      localStorage.setItem("ssl_session", data);
    } catch (error: any) {
      if (typeof window !== "undefined") {
        console.error(error);
      }
    }
  }

  getSession() {
    try {
      const value = localStorage.getItem("ssl_session");
      if (value) {
        const session = JSON.parse(value);
        return session as ISession;
      }
      return null;
    } catch (error: any) {
      if (typeof window !== "undefined") {
        console.error(error);
      }
      return null;
    }
  }

  removeSession() {
    localStorage.removeItem("ssl_session");
  }
}

export default new TokenService();
