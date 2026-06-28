import axios from 'axios'
import type { Employee } from '../redux/employeeSlice'

const API_BASE_URL = 'https://jsonplaceholder.typicode.com'

// Map API response to Employee type
const mapUserToEmployee = (user: any): Employee => ({
  id: user.id,
  name: user.name,
  email: user.email,
  department: user.company?.name || 'General',
})

export const employeeApi = {
  fetchEmployees: async (): Promise<Employee[]> => {
    const response = await axios.get(`${API_BASE_URL}/users`)
    return response.data.map(mapUserToEmployee)
  },

  getEmployeeById: async (id: number): Promise<Employee> => {
    const response = await axios.get(`${API_BASE_URL}/users/${id}`)
    return mapUserToEmployee(response.data)
  },
}
