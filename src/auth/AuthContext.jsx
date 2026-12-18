
import {
  createContext,
  useContext,
  useState,
} from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

  // Restore authentication data from sessionStorage
  const [auth, setAuth] = useState(() => {
    try {
      const savedUser = sessionStorage.getItem("user");
      const savedToken = sessionStorage.getItem("token");

      if (!savedUser || !savedToken) {
        return {
          user: null,
          token: null,
        };
      }

      const parsedUser = JSON.parse(savedUser);

      if (!parsedUser?.email || !parsedUser?.role) {
        sessionStorage.removeItem("user");
        sessionStorage.removeItem("token");

        return {
          user: null,
          token: null,
        };
      }

      return {
        user: parsedUser,
        token: savedToken,
      };

    } catch {
      sessionStorage.removeItem("user");
      sessionStorage.removeItem("token");

      return {
        user: null,
        token: null,
      };
    }
  });

  const { user, token } = auth;

  // Login
  const login = (authData) => {
    if (
      !authData?.token ||
      !authData?.email ||
      !authData?.role
    ) {
      throw new Error("Invalid authentication response");
    }

    const loggedInUser = {
      userId: authData.userId,
      name: authData.name,
      email: authData.email,
      role: authData.role,
    };

    // Save authentication data
    sessionStorage.setItem("token", authData.token);
    sessionStorage.setItem(
      "user",
      JSON.stringify(loggedInUser)
    );

    // Update Context API state
    setAuth({
      user: loggedInUser,
      token: authData.token,
    });
  };

  // Logout
  const logout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");

    setAuth({
      user: null,
      token: null,
    });
  };

  // Shared authentication data
  const value = {
    user,
    token,
    isAuthenticated: Boolean(token && user),
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom authentication hook
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
};
