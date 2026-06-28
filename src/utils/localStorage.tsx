import type { Employee } from '../redux/employeeSlice'

const EMPLOYEES_KEY = 'employees'

export const saveEmployees = (employees: Employee[]) => {
  try {
    localStorage.setItem(
      EMPLOYEES_KEY,
      JSON.stringify(employees)
    )
  } catch (error) {
    console.error('Failed to save employees', error)
  }
}

export const loadEmployees = (): Employee[] => {
  try {
    const data = localStorage.getItem(EMPLOYEES_KEY)

    if (!data) {
      return []
    }

    return JSON.parse(data)
  } catch (error) {
    console.error('Failed to load employees', error)
    return []
  }
}