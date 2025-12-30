const KEY = "jungle_demo_users_v1";

export function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveUsers(users) {
  localStorage.setItem(KEY, JSON.stringify(users));
}

export function registerUser({ name, email, password, location, gender }) {
  const users = loadUsers();
  if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
    return { ok: false, error: "Uživatel s tímto e-mailem už existuje." };
  }
  users.push({ id: crypto.randomUUID(), name, email, password, location, gender });
  saveUsers(users);
  return { ok: true };
}

export function loginUser({ email, password }) {
  const users = loadUsers();
  const found = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );
  if (!found) return { ok: false, error: "Špatný e-mail nebo heslo." };
  return { ok: true, user: { id: found.id, name: found.name, email: found.email } };
}
