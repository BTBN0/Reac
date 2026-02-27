import axios from "axios";

const API_URL = "http://localhost:3001/todos";

export const fetchTodosAPI = () => axios.get(API_URL);
export const addTodoAPI = (todo) => axios.post(API_URL, todo);
export const toggleTodoAPI = (id, done) =>
    axios.patch(`${API_URL}/${id}`, { done });
export const deleteTodoAPI = (id) => axios.delete(`${API_URL}/${id}`);
