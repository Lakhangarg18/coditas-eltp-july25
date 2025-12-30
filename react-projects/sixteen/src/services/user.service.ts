import { toast } from "react-toastify";
import { axiosInstance } from "./axios.instance"

const getUsers = async () => {
    try {
        const { data } = await axiosInstance.get('/users');
        return data;
    } catch (e) {
        throw e;
    }
}

export default {
    getUsers
}