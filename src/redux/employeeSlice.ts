import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { employeeApi } from '../services/employeeApi'
import { loadEmployees } from '../utils/localStorage'
export interface Employee {
  id: number
  name: string
  email: string
  department: string
}

export interface EmployeesState {
  employees: Employee[]
  loading: boolean
  error: string | null
  searchTerm: string
  selectedDepartment: string
  currentPage: number
}
const initialState: EmployeesState = {
  employees: loadEmployees(),
  loading: false,
  error: null,
  searchTerm: '',
  selectedDepartment: 'All',
  currentPage: 1,
}

// Async Thunk
export const fetchEmployees = createAsyncThunk(
  'employees/fetchEmployees',
  async (_, { rejectWithValue }) => {
    try {
      const savedEmployees = loadEmployees()

      if (savedEmployees.length > 0) {
        return savedEmployees
      }

      const data = await employeeApi.fetchEmployees()
      return data
    } catch (error: any) {
      return rejectWithValue(
        error.message || 'Failed to fetch employees'
      )
    }
  }
)

const employeesSlice = createSlice({
  name: 'employees',
  initialState,
  reducers: {
    addEmployee(state, action: PayloadAction<Employee>) {
      state.employees.push(action.payload)
    },
    updateEmployee(state, action: PayloadAction<Employee>) {
      const index = state.employees.findIndex(
        (item) => item.id === action.payload.id
      )
      if (index >= 0) {
        state.employees[index] = action.payload
      }
    },
    deleteEmployee(state, action: PayloadAction<number>) {
      state.employees = state.employees.filter(
        (item) => item.id !== action.payload
      )
    },
    setSearchTerm(state, action: PayloadAction<string>) {
      state.searchTerm = action.payload
      state.currentPage = 1
    },
    setSelectedDepartment(state, action: PayloadAction<string>) {
      state.selectedDepartment = action.payload
      state.currentPage = 1
    },
    setCurrentPage(state, action: PayloadAction<number>) {
      state.currentPage = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmployees.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.loading = false
        state.employees = action.payload
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.loading = false
        state.error = (action.payload as string) || 'Failed to fetch employees'
      })
  },
})

export const {
  addEmployee,
  updateEmployee,
  deleteEmployee,
  setSearchTerm,
  setSelectedDepartment,
  setCurrentPage,
} = employeesSlice.actions

export default employeesSlice.reducer
