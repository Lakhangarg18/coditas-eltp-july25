import { userForm } from "./two-references.js";
import { users } from "./two.js";


export const registerAllEvents = () => {
    userForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const userFormData = new FormData(userForm);
        const userData = {};

        for(let [key, value] of userFormData.entries()) {
            userData[key] = value;
        }
        
        users.push(userData);
    });
}