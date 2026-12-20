import axios from "axios";

const API_URL = "http://localhost:3001/students";

// GET -  fetch all the students
export const getStudents = () => {
    return axios.get(API_URL);
}
// POST - Add new students
export const addStudent = (student) => {
    return axios.post(API_URL, student);
}
// PUT - Update the students
export const updateStudent = (id, student) => {
    return axios.put(`${API_URL}/${id}`, student);
}
// DELETE - Delete the student
export const deleteStudent = (id) => {
    return axios.delete(`${API_URL}/${id}`);
}