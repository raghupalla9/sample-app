import { createContext } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {

  function login(username, password) {

    if (username === "admin" && password === "password@123") {
      return true;
    }

    return false;
  }

  return (
    <AuthContext.Provider
      value={{ login }}
    >
      {children}
    </AuthContext.Provider>
  );
}