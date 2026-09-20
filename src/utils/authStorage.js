const USERS_KEY = "resumeai_users";
const CURRENT_USER_KEY = "resumeai_current_user";

export function getUsers() {
  try {
    const storedUsers = localStorage.getItem(USERS_KEY);

    return storedUsers ? JSON.parse(storedUsers) : [];
  } catch {
    return [];
  }
}

export function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getCurrentUser() {
  try {
    const storedUser = localStorage.getItem(CURRENT_USER_KEY);

    return storedUser ? JSON.parse(storedUser) : null;
  } catch {
    return null;
  }
}

export function saveCurrentUser(user) {
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
}

export function removeCurrentUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
}

export function registerUser(user) {
  const users = getUsers();

  const existingUser = users.find(
    (item) =>
      item.email.toLowerCase() === user.email.toLowerCase()
  );

  if (existingUser) {
    return {
      success: false,
      message: "An account with this email already exists.",
    };
  }

  const newUser = {
    id: crypto.randomUUID(),
    name: user.name,
    email: user.email,
    password: user.password,
    createdAt: new Date().toISOString(),
  };

  saveUsers([...users, newUser]);
  saveCurrentUser(newUser);

  return {
    success: true,
    user: newUser,
  };
}

export function loginUser(email, password) {
  const users = getUsers();

  const user = users.find(
    (item) =>
      item.email.toLowerCase() === email.toLowerCase() &&
      item.password === password
  );

  if (!user) {
    return {
      success: false,
      message: "Invalid email or password.",
    };
  }

  saveCurrentUser(user);

  return {
    success: true,
    user,
  };
}