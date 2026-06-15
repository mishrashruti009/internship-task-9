import { login, logout, getCurrentUser } from "./auth.js";
import { getUsers, getRoles, getPermissions } from "./api.js";

const app = document.getElementById("app") as HTMLElement;

function renderLogin() {
  app.innerHTML = `
    <div class="card">
      <h2>Login</h2>
      <input id="username" placeholder="Username"/>
      <input id="password" type="password" placeholder="Password"/>
      <button id="loginBtn">Login</button>
    </div>
  `;

  document.getElementById("loginBtn")!.addEventListener("click", async () => {
    const username = (document.getElementById("username") as HTMLInputElement).value;
    const password = (document.getElementById("password") as HTMLInputElement).value;

    const success = await login(username, password);

    if (success) {
      renderDashboard();
    } else {
      alert("Invalid credentials");
    }
  });
}

async function renderDashboard() {
  const users = await getUsers();
  const roles = await getRoles();
  const permissions = await getPermissions();

  app.innerHTML = `
    <div class="dashboard">
      <h2>Dashboard</h2>
      <button id="logoutBtn">Logout</button>

      <h3>Users</h3>
      ${users.map((u: any) => `<p>${u.username}</p>`).join("")}

      <h3>Roles</h3>
      ${roles.map((r: any) => `<p>${r.name}</p>`).join("")}

      <h3>Permissions</h3>
      ${permissions
        .map(
          (p: any) =>
            `<p>Role ${p.roleId} → Edit: ${p.canEdit}, Delete: ${p.canDelete}</p>`
        )
        .join("")}
    </div>
  `;

  document.getElementById("logoutBtn")!.addEventListener("click", () => {
    logout();
    renderLogin();
  });
}

function init() {
  const user = getCurrentUser();

  if (user) {
    renderDashboard();
  } else {
    renderLogin();
  }
}

init();