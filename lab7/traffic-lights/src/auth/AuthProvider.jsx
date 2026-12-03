import { useState } from "react";
import PropTypes from "prop-types";
import AuthContext from "./authContext";
import { MOCK_USERS } from "./mockUsers";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const isAuthenticated = user !== null;

  const login = ({ username, password }) => {
    const matchedUser = MOCK_USERS.find(
      (candidate) =>
        candidate.username === username && candidate.password === password,
    );

    if (!matchedUser) {
      return false;
    }

    // Пароль до стану не копіюється.
    setUser({ id: matchedUser.id, name: matchedUser.name });
    return true;
  };

  const logout = () => setUser(null);

  const value = { user, isAuthenticated, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
