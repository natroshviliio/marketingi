import axios from "axios";

export const ponyApi = axios.create({
    baseURL: "https://ponyapi.net/v1/",
});
