const mockUsers = [
  {
    id: 1,
    name: "sara Mostafa",
    email: "sara@gmail.com",
    password: "12345678",
    role: "user",
    isBlocked: false,
  },
  {
    id: 2,
    name: "Admin",
    email: "admin@gmail.com",
    password: "12345678",
    role: "admin",
    isBlocked: false,
  },
];

export function loginMockUser(email, password) {
  const user = mockUsers.find(
    (item) => item.email === email && item.password === password,
  );

  if (!user) {
    return { status: 401, msg: "Invalid email or Password" };
  }

  if (user.isBlocked) {
    return { status: 403, msg: "Account Blocked" };
  }

  const safeUser = { ...user };
  delete safeUser.password;

  return {
    status: 200,
    user: safeUser,
    token: `mock-token-${user.id}`,
  };
}
