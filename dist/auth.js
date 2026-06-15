var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { getUsers } from "./api.js";
let currentUser = null;
export function login(username, password) {
    return __awaiter(this, void 0, void 0, function* () {
        const users = yield getUsers();
        const user = users.find((u) => u.username === username && u.password === password);
        if (user) {
            currentUser = user;
            localStorage.setItem("user", JSON.stringify(user));
            return true;
        }
        return false;
    });
}
export function logout() {
    currentUser = null;
    localStorage.removeItem("user");
}
export function getCurrentUser() {
    return JSON.parse(localStorage.getItem("user") || "null");
}
