import { createContext, useContext, useState, ReactNode } from "react";

interface User {
  email: string;
  fullName: string;
  username: string;
  churchName: string;
  churchLocation: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo credentials
const DEMO_EMAIL = "edwardmugao1@gmail.com";
const DEMO_PASSWORD = "muthaka1420";

const DEMO_USER: User = {
  email: DEMO_EMAIL,
  fullName: "Edward Mugao",
  username: "edwardmugao",
  churchName: "Grace Community Church",
  churchLocation: "Kathwana, Kenya",
  role: "admin",
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, password: string): boolean => {
    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      setUser(DEMO_USER);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
