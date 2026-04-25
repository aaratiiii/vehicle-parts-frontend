import axios from "axios";

const API_URL = "http://localhost:5144/api/Parts";

export const getParts = async () => {
    return await axios.get(API_URL);
};

export const addPart = async (data) => {
    return await axios.post(API_URL, data);
};

export const updatePart = async (id, data) => {
    return await axios.put(`${API_URL}/${id}`, data);
};

export const deletePart = async (id) => {
    return await axios.delete(`${API_URL}/${id}`);
};