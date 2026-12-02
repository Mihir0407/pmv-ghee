
import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext.js";

const USER_KEY = "pmv-customer-user";
const SESSION_USER_KEY = "pmv-customer-session-user";
const ACCOUNTS_KEY = "pmv-customer-accounts";

function getAccounts() {
  try {
    return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "[]");
  } catch {
    return [];
  }
}

function getStoredUser() {
  try {
    const persistentUser = localStorage.getItem(USER_KEY);

    if (persistentUser) {
      return JSON.parse(persistentUser);
    }

    const sessionUser = sessionStorage.getItem(SESSION_USER_KEY);

    return sessionUser ? JSON.parse(sessionUser) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredUser());

  const [rememberMe, setRememberMe] = useState(() => {
    try {
      return Boolean(localStorage.getItem(USER_KEY));
    } catch {
      return false;
    }
  });

  // Save user in the correct storage
  useEffect(() => {
    if (user) {
      if (rememberMe) {
        localStorage.setItem(USER_KEY, JSON.stringify(user));
        sessionStorage.removeItem(SESSION_USER_KEY);
      } else {
        localStorage.removeItem(USER_KEY);

        sessionStorage.setItem(
          SESSION_USER_KEY,
          JSON.stringify(user)
        );
      }
    } else {
      localStorage.removeItem(USER_KEY);
      sessionStorage.removeItem(SESSION_USER_KEY);
    }
  }, [user, rememberMe]);

  // Signup
  const signup = (userData) => {
    const accounts = getAccounts();

    if (
      accounts.some(
        (account) =>
          account.email.toLowerCase() ===
          userData.email.toLowerCase()
      )
    ) {
      throw new Error(
        "An account with this email already exists."
      );
    }

    if (
      accounts.some(
        (account) => account.mobile === userData.mobile
      )
    ) {
      throw new Error(
        "An account with this mobile number already exists."
      );
    }

    const newUser = {
      id: Date.now().toString(),
      fullName: userData.fullName,
      mobile: userData.mobile,
      email: userData.email,
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(
      ACCOUNTS_KEY,
      JSON.stringify([...accounts, newUser])
    );

    localStorage.removeItem(USER_KEY);
    sessionStorage.removeItem(SESSION_USER_KEY);

    setRememberMe(false);
    setUser(newUser);

    return newUser;
  };

  // Login
  const login = (identifier, shouldRemember = false) => {
    const accounts = getAccounts();

    const account = accounts.find(
      (item) =>
        item.email.toLowerCase() ===
          identifier.toLowerCase() ||
        item.mobile === identifier
    );

    if (!account) {
      throw new Error(
        "Account not found. Please sign up first."
      );
    }

    // Clear previous login
    localStorage.removeItem(USER_KEY);
    sessionStorage.removeItem(SESSION_USER_KEY);

    setRememberMe(shouldRemember);
    setUser(account);

    // Immediately save to selected storage
    if (shouldRemember) {
      localStorage.setItem(
        USER_KEY,
        JSON.stringify(account)
      );
    } else {
      sessionStorage.setItem(
        SESSION_USER_KEY,
        JSON.stringify(account)
      );
    }

    return account;
  };

  // Logout
  const logout = () => {
    localStorage.removeItem(USER_KEY);
    sessionStorage.removeItem(SESSION_USER_KEY);

    setUser(null);
    setRememberMe(false);
  };

  // Update Profile
  const updateProfile = (updatedData) => {
    if (!user) return;

    const updatedUser = {
      ...user,
      ...updatedData,
    };

    const accounts = getAccounts();

    const updatedAccounts = accounts.map((account) =>
      account.id === user.id ? updatedUser : account
    );

    localStorage.setItem(
      ACCOUNTS_KEY,
      JSON.stringify(updatedAccounts)
    );

    setUser(updatedUser);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        rememberMe,
        signup,
        login,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
