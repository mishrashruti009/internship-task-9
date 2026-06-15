var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { login, logout, getCurrentUser } from "./auth.js";
import { getUsers, getRoles, getPermissions } from "./api.js";
const app = document.getElementById("app");
function renderLogin() {
    app.innerHTML = `
    <div class="card">
      <h2>Login</h2>
      <input id="username" placeholder="Username"/>
      <input id="password" type="password" placeholder="Password"/>
      <button id="loginBtn">Login</button>
    </div>
  `;
    document.getElementById("loginBtn").addEventListener("click", () => __awaiter(this, void 0, void 0, function* () {
        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;
        const success = yield login(username, password);
        if (success) {
            renderDashboard();
        }
        else {
            alert("Invalid credentials");
        }
    }));
}
function renderDashboard() {
    return __awaiter(this, void 0, void 0, function* () {
        const users = yield getUsers();
        const roles = yield getRoles();
        const permissions = yield getPermissions();
        app.innerHTML = `
    <div class="dashboard">
      <h2>Dashboard</h2>
      <button id="logoutBtn">Logout</button>

      <h3>Users</h3>
      ${users.map((u) => `<p>${u.username}</p>`).join("")}

      <h3>Roles</h3>
      ${roles.map((r) => `<p>${r.name}</p>`).join("")}

      <h3>Permissions</h3>
      ${permissions
            .map((p) => `<p>Role ${p.roleId} → Edit: ${p.canEdit}, Delete: ${p.canDelete}</p>`)
            .join("")}
    </div>
  `;
        document.getElementById("logoutBtn").addEventListener("click", () => {
            logout();
            renderLogin();
        });
    });
}
function init() {
    const user = getCurrentUser();
    if (user) {
        renderDashboard();
    }
    else {
        renderLogin();
    }
}
init();
