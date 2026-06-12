import axios from "axios";

const API = "http://localhost:5000/api/subjects";

export const getSubjects = () => axios.get(API);

export const createSubject = (data) => axios.post(API, data);