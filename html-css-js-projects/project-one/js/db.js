import { LOCAL_STORAGE } from "./constants.js";

const insert = (key, data, type=LOCAL_STORAGE.SINGLE) => {
    if(type != LOCAL_STORAGE.SINGLE) {
        data = [...(JSON.parse(localStorage.getItem(key) || '[]')), data]
    }

    localStorage.setItem(key, JSON.stringify(data));
}

const get = (key, type=LOCAL_STORAGE.SINGLE) => {
    return JSON.parse(localStorage.getItem(key) || (type === LOCAL_STORAGE.MULTI ? '[]' : ''));
}

export default {
    insert,
    get
}

// insert("interns", { name: "a" }, LOCAL_STORAGE.MULTI);
// insert("interns", { name: "b" }, LOCAL_STORAGE.MULTI);

// insert("numbers", 1, LOCAL_STORAGE.MULTI);
// insert("numbers", 100, LOCAL_STORAGE.MULTI);

// insert("employee", 10830);
// insert("employee", 10831);