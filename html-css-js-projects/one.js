const leftMenu = document.querySelector(".left-menu");
const nameSpan = document.querySelector(".name");
const usernameSpan = document.querySelector(".username");

const getUsers = async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json();

    return data;
}

const displayUserDetails = (user) => {
    nameSpan.innerText = user.name;
    usernameSpan.innerText = user.username;
}

const populateLeftMenu = (users) => {
    for(let user of users) {
        const div = document.createElement("div");
        div.classList.add('menu-item');

        const span = document.createElement("span");
        span.innerText = user.name;

        div.appendChild(span);

        div.addEventListener("click", () => displayUserDetails(user))

        leftMenu.appendChild(div);
    }
}

const main = async () => {
    const users = await getUsers();
    populateLeftMenu(users);
}

main();