import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addEmployee, updateEmployee } from '../redux/employeeSlice'
import type { Employee } from '../redux/employeeSlice'
import './EmployeeForm.css'
import { toast } from 'react-toastify'

interface EmployeeFormProps {
  onClose: () => void
  employee?: Employee
}

const EmployeeForm = ({
  onClose,
  employee,
}: EmployeeFormProps) => {
  const dispatch = useDispatch()
 const [formData, setFormData] = useState({
  name: employee?.name || '',
  email: employee?.email || '',
  department: employee?.department || 'General',
})
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format'
    }

    if (!formData.department.trim()) {
      newErrors.department = 'Department is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

if (!validateForm()) {
  toast.error('Please fix validation errors')
  return
}

  if (employee) {
  dispatch(
    updateEmployee({
      id: employee.id,
      name: formData.name,
      email: formData.email,
      department: formData.department,
    })
  )
   toast.success('Employee updated successfully')
} else {
  dispatch(
    addEmployee({
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      department: formData.department,
    })
  )
  toast.success('Employee added successfully')
}
    onClose()
  }

  return (
    <div className="employee-form-overlay">
      <div className="employee-form-container">
        <h2>{employee ? 'Edit Employee' : 'Add New Employee'}</h2>
        <form onSubmit={handleSubmit} className="employee-form">
          <div className="form-group">
            <label htmlFor="name">Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={errors.name ? 'error' : ''}
              placeholder="Enter employee name"
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'error' : ''}
              placeholder="Enter employee email"
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="department">Department *</label>
            <select
              id="department"
              name="department"
              value={formData.department}
              onChange={handleChange}
            >
              <option value="General">General</option>
              <option value="IT">IT</option>
              <option value="Sales">Sales</option>
              <option value="Finance">Finance</option>
              <option value="HR">HR</option>
            </select>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {employee ? 'Update Employee' : 'Add Employee'}
            </button>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EmployeeForm
