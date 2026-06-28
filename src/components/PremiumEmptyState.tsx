import './PremiumEmptyState.css'

interface PremiumEmptyStateProps {
  onAddClick: () => void
}

const PremiumEmptyState = ({ onAddClick }: PremiumEmptyStateProps) => {
  return (
    <div className="premium-empty-state">
      <div className="premium-empty-state__icon">📋</div>
      <h3 className="premium-empty-state__title">No employees yet</h3>
      <p className="premium-empty-state__description">
        Get started by adding your first employee to the system
      </p>
      <button className="btn btn-primary" onClick={onAddClick}>
        + Add Employee
      </button>
    </div>
  )
}

export default PremiumEmptyState
