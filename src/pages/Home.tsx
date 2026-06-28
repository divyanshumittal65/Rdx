import { useState, useMemo, useRef, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import type { RootState, AppDispatch } from '../redux/store'
import { deleteEmployee } from '../redux/employeeSlice'
import type { Employee } from '../redux/employeeSlice'
import { useThemeStore } from '../store/themeStore'
import { staggerReveal } from '../utils/animations'

import SearchBar from '../components/SearchBar'
import DepartmentFilter from '../components/DepartmentFilter'
import EmployeeForm from '../components/EmployeeForm'
import EmployeeCardPremium from '../components/EmployeeCardPremium'
import Pagination from '../components/Pagination'
import ConfirmModal from '../components/ConfirmModal'
import StatCard from '../components/StatCard'
import PremiumEmptyState from '../components/PremiumEmptyState'
import ThemeToggle from '../components/ThemeToggle'
import { ThreeDBackground } from '../components/ThreeDBackground'

import './Home.css'

const ITEMS_PER_PAGE = 5

const Home = () => {
  const dispatch = useDispatch<AppDispatch>()
  const isDarkMode = useThemeStore((state) => state.isDarkMode)

  const [showForm, setShowForm] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null)
  const [employeeToDelete, setEmployeeToDelete] = useState<Employee | null>(null)

  const headerRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const controlsRef = useRef<HTMLDivElement>(null)
  const employeeListRef = useRef<HTMLDivElement>(null)

  const {
    employees,
    searchTerm,
    selectedDepartment,
    currentPage,
  } = useSelector((state: RootState) => state.employees)

  // Animations on mount
  useEffect(() => {
    const timeline = [
      { ref: headerRef.current, delay: 0 },
      { ref: statsRef.current, delay: 0.1 },
      { ref: controlsRef.current, delay: 0.2 },
      { ref: employeeListRef.current, delay: 0.3 },
    ]

    timeline.forEach(({ ref, delay }) => {
      if (ref) {
        staggerReveal(ref, delay)
      }
    })
  }, [])

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const matchesSearch =
        searchTerm === '' ||
        employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.email.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesDepartment =
        selectedDepartment === 'All' ||
        employee.department === selectedDepartment

      return matchesSearch && matchesDepartment
    })
  }, [employees, searchTerm, selectedDepartment])

  const totalDepartments = new Set(
    employees.map((employee) => employee.department)
  ).size

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const paginatedEmployees = filteredEmployees.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  )

  return (
    <div className="home">
      <ThreeDBackground isDarkMode={isDarkMode} />

      <header className="header" ref={headerRef}>
        <div>
          <h1>Employee Management System</h1>
        </div>
        <div className="header__actions">
          <ThemeToggle />
        </div>
      </header>

      <div className="dashboard-stats" ref={statsRef}>
        <StatCard
          label="Total Employees"
          value={employees.length}
          icon="👥"
          color="primary"
        />
        <StatCard
          label="Departments"
          value={totalDepartments}
          icon="🏢"
          color="primary"
        />
        <StatCard
          label="Search Results"
          value={filteredEmployees.length}
          icon="🔍"
          color="primary"
        />
      </div>

      <div className="controls-section" ref={controlsRef}>
        <SearchBar />
        <DepartmentFilter />
        <button
          className="btn btn-primary"
          onClick={() => {
            setSelectedEmployee(null)
            setShowForm(true)
          }}
        >
          + Add Employee
        </button>
      </div>

      <div className="employee-section" ref={employeeListRef}>
        {paginatedEmployees.length > 0 ? (
          <>
            <div className="employee-list">
              {paginatedEmployees.map((employee) => (
                <EmployeeCardPremium
                  key={employee.id}
                  employee={employee}
                  onEdit={(employee) => {
                    setSelectedEmployee(employee)
                    setShowForm(true)
                  }}
                  onDelete={(employee) => {
                    setEmployeeToDelete(employee)
                  }}
                />
              ))}
            </div>

            <Pagination
              itemsPerPage={ITEMS_PER_PAGE}
              totalItems={filteredEmployees.length}
            />
          </>
        ) : (
          <PremiumEmptyState
            onAddClick={() => {
              setSelectedEmployee(null)
              setShowForm(true)
            }}
          />
        )}
      </div>

      {showForm && (
        <EmployeeForm
          employee={selectedEmployee || undefined}
          onClose={() => {
            setShowForm(false)
            setSelectedEmployee(null)
          }}
        />
      )}

      {employeeToDelete && (
        <ConfirmModal
          title="Delete Employee"
          message={`Are you sure you want to delete ${employeeToDelete.name}?`}
          onCancel={() => {
            setEmployeeToDelete(null)
          }}
          onConfirm={() => {
            dispatch(deleteEmployee(employeeToDelete.id))
            toast.success('Employee deleted successfully')
            setEmployeeToDelete(null)
          }}
        />
      )}
    </div>
  )
}

export default Home