import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../redux/store'
import { setSelectedDepartment } from '../redux/employeeSlice'
import './DepartmentFilter.css'

const DEPARTMENTS = ['All', 'General', 'IT', 'Sales', 'Finance', 'HR']

const DepartmentFilter = () => {
  const dispatch = useDispatch()
  const selectedDepartment = useSelector(
    (state: RootState) => state.employees.selectedDepartment
  )

  const handleDepartmentChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    dispatch(setSelectedDepartment(e.target.value))
  }

  return (
    <div className="department-filter">
      <label htmlFor="department-select">Filter by Department:</label>
      <select
        id="department-select"
        value={selectedDepartment}
        onChange={handleDepartmentChange}
        className="department-select"
      >
        {DEPARTMENTS.map((dept) => (
          <option key={dept} value={dept}>
            {dept}
          </option>
        ))}
      </select>
    </div>
  )
}

export default DepartmentFilter
