import {  useState } from "react";
import AuthContext from "./AuthContextValue";
import {
  getCurrentUser,
  getUsers,
  loginUser,
  registerUser,
  removeCurrentUser,
  saveCurrentUser,
  saveUsers,
} from "../utils/authStorage";

function AuthProvider({ children }) {
 const [user, setUser] = useState(() => getCurrentUser());
const [loading] = useState(false);

 
  function signup(userData) {
    const result = registerUser(userData);

    if (result.success) {
      setUser(result.user);
    }

    return result;
  }

  function login(email, password) {
    const result = loginUser(email, password);

    if (result.success) {
      setUser(result.user);
    }

    return result;
  }

  function logout() {
    removeCurrentUser();
    setUser(null);
  }
  function updateUser(updates) {
  if (!user) {
    return;
  }

  const updatedUser = {
    ...user,
    ...updates,
  };

  const users = getUsers();

  const updatedUsers = users.map((item) =>
    item.id === user.id ? updatedUser : item
  );

  saveUsers(updatedUsers);
  saveCurrentUser(updatedUser);
  setUser(updatedUser);
}

 const value = {
  user,
  loading,
  isAuthenticated: Boolean(user),
  signup,
  login,
  logout,
  updateUser,
};

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export { AuthProvider };