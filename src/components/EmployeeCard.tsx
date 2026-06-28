import type { Employee } from '../redux/employeeSlice'
import './EmployeeCard.css'

interface EmployeeCardProps {
  employee: Employee
  onEdit: (employee: Employee) => void
  onDelete: (employee: Employee) => void
}

const EmployeeCard = ({
  employee,
  onEdit,
  onDelete,
}: EmployeeCardProps) => {
  return (
    <div className="employee-card">
      <div className="employee-card-content">
        <h3 className="employee-name">{employee.name}</h3>

        <p className="employee-email">
          <strong>Email:</strong> {employee.email}
        </p>

        <p className="employee-department">
          <strong>Department:</strong> {employee.department}
        </p>

        <p className="employee-id">
          <strong>ID:</strong> {employee.id}
        </p>
      </div>

      <div className="employee-card-actions">
        <button
          className="btn btn-secondary"
          onClick={() => onEdit(employee)}
        >
          Edit
        </button>

        <button
          className="btn btn-danger"
          onClick={() => onDelete(employee)}
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default EmployeeCard