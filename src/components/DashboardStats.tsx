import './DashboardStats.css'

interface DashboardStatsProps {
  totalEmployees: number
  totalDepartments: number
  filteredEmployees: number
}

const DashboardStats = ({
  totalEmployees,
  totalDepartments,
  filteredEmployees,
}: DashboardStatsProps) => {
  return (
    <div className="stats-container">
      <div className="stat-card">
        <h3>Total Employees</h3>
        <p>{totalEmployees}</p>
      </div>

      <div className="stat-card">
        <h3>Departments</h3>
        <p>{totalDepartments}</p>
      </div>

      <div className="stat-card">
        <h3>Results</h3>
        <p>{filteredEmployees}</p>
      </div>
    </div>
  )
}

export default DashboardStats 