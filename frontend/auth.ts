import { getUsers } from "./api.js";

let currentUser: any = null;

export async function login(username: string, password: string) {
  const users = await getUsers();

  const user = users.find(
    (u: any) => u.username === username && u.password === password
  );

  if (user) {
    currentUser = user;
    localStorage.setItem("user", JSON.stringify(user));
    return true;
  }

  return false;
}

export function logout() {
  currentUser = null;
  localStorage.removeItem("user");
}

export function getCurrentUser() {
  return JSON.parse(localStorage.getItem("user") || "null");
}