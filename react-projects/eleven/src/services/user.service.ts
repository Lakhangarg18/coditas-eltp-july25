
const getUsers = async () => {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        const data = await response.json()
        return data;
    } catch (e) {
        throw e;
    }
}

export default {
    getUsers
}