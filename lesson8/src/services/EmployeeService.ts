import axios from 'axios';

const API_URL = 'http://localhost:8081/api/employees'; // Replace with your backend API URL

export const getEmployees = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const addEmployee = async (employee: { firstName: string; lastName: string; email: string }) => {
  const response = await axios.post(API_URL, employee);
  return response.data;
};
