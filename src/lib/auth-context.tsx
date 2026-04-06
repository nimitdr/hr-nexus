import { createContext, useContext, useState, ReactNode } from "react";

interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "employee";
  department: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  signup: (data: { name: string; email: string; password: string; role: "admin" | "employee"; department: string }) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem("hr_user");
    return stored ? JSON.parse(stored) : null;
  });

  const login = (email: string, _password: string) => {
    // Mock login
    const mockUser: User = {
      id: "1",
      name: email.includes("admin") ? "Admin User" : "John Doe",
      email,
      role: email.includes("admin") ? "admin" : "employee",
      department: "Engineering",
    };
    setUser(mockUser);
    localStorage.setItem("hr_user", JSON.stringify(mockUser));
    return true;
  };

  const signup = (data: { name: string; email: string; password: string; role: "admin" | "employee"; department: string }) => {
    const newUser: User = {
      id: Date.now().toString(),
      name: data.name,
      email: data.email,
      role: data.role,
      department: data.department,
    };
    setUser(newUser);
    localStorage.setItem("hr_user", JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("hr_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
