import axios from "axios";

const API = "http://localhost:5000/api/tasks";

export const getTasksByUser = (userId) => {
  return axios.get(`${API}/user/${userId}`);
};

export const createTask = (taskData) => {
  return axios.post(API, taskData);
};

export const markTaskComplete = (taskId) => {
  return axios.post(`${API}/mark-complete`, {
    taskId
  });
};