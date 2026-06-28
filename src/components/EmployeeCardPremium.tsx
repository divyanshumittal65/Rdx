import { useRef, useEffect } from 'react'
import type { Employee } from '../redux/employeeSlice'
import { hoverScale, slideOutLeft } from '../utils/animations'
import './EmployeeCardPremium.css'

interface EmployeeCardPremiumProps {
  employee: Employee
  onEdit: (employee: Employee) => void
  onDelete: (employee: Employee) => void
}

const EmployeeCardPremium = ({
  employee,
  onEdit,
  onDelete,
}: EmployeeCardPremiumProps) => {
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    hoverScale(cardRef.current, 1.01, 0.3)
  }, [])

  const handleDelete = () => {
    if (cardRef.current) {
      slideOutLeft(cardRef.current, 0.3).then(() => {
        onDelete(employee)
      })
    }
  }

  const getDepartmentColor = (dept: string) => {
    const colors: Record<string, string> = {
      IT: 'badge--blue',
      Sales: 'badge--green',
      HR: 'badge--purple',
      Finance: 'badge--orange',
      General: 'badge--gray',
    }
    return colors[dept] || 'badge--gray'
  }

  return (
    <div className="employee-card-premium" ref={cardRef}>
      <div className="employee-card-premium__header">
        <div className="employee-card-premium__avatar">
          {employee.name.charAt(0).toUpperCase()}
        </div>
        <div className="employee-card-premium__title-group">
          <h3 className="employee-card-premium__name">{employee.name}</h3>
          <span className={`badge ${getDepartmentColor(employee.department)}`}>
            {employee.department}
          </span>
        </div>
      </div>

      <div className="employee-card-premium__details">
        <div className="employee-card-premium__detail">
          <span className="employee-card-premium__label">Email</span>
          <span className="employee-card-premium__value">{employee.email}</span>
        </div>
        <div className="employee-card-premium__detail">
          <span className="employee-card-premium__label">ID</span>
          <span className="employee-card-premium__value">{employee.id}</span>
        </div>
      </div>

      <div className="employee-card-premium__actions">
        <button
          className="btn btn-secondary"
          onClick={() => onEdit(employee)}
        >
          Edit
        </button>
        <button
          className="btn btn-danger"
          onClick={handleDelete}
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default EmployeeCardPremium
