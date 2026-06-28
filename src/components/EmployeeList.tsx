import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '../redux/store'
import { fetchEmployees } from '../redux/employeeSlice'
import EmployeeCard from './EmployeeCard'
import './EmployeeList.css'

const EmployeeList = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { employees, loading, error } = useSelector(
    (state: RootState) => state.employees
  )

  useEffect(() => {
    dispatch(fetchEmployees())
  }, [dispatch])

  if (loading) {
    return <div className="employee-list loading">Loading employees...</div>
  }

  if (error) {
    return <div className="employee-list error">Error: {error}</div>
  }

  if (employees.length === 0) {
    return <div className="employee-list empty">No employees found</div>
  }

  return (
    <div className="employee-list">
      {employees.map((employee) => (
        <EmployeeCard
  key={employee.id}
  employee={employee}
  onEdit={() => {}}
  onDelete={() => {}}
/>
      ))}
    </div>
  )
}

export default EmployeeList
