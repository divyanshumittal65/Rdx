import { configureStore } from '@reduxjs/toolkit'
import employeesReducer from './employeeSlice'
import { saveEmployees } from '../utils/localStorage'

export const store = configureStore({
  reducer: {
    employees: employeesReducer,
  },
})
store.subscribe(() => {
  const state = store.getState()

  saveEmployees(
    state.employees.employees
  )
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch