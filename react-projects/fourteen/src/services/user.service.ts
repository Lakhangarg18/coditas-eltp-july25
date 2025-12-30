import { axiosInstance } from "./axios.instance";

const getUsers = async () => {
    try {
        const {data} = await axiosInstance.get('/users');
        return data;
    } catch (e) {
        console.log('something went wrong');
    }
}

const postUser = async () => {
    try {
        const {data} = await axiosInstance.post('/user', { name: 'abcd' });
        return data;
    } catch (e) {
        console.log('something went wrong');
    }
}

export default {
    getUsers
}