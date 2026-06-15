const BASE_URL = "http://localhost:3000";

export async function getUsers() {
  const res = await fetch(`${BASE_URL}/users`);
  return res.json();
}

export async function getRoles() {
  const res = await fetch(`${BASE_URL}/roles`);
  return res.json();
}

export async function getPermissions() {
  const res = await fetch(`${BASE_URL}/permissions`);
  return res.json();
}