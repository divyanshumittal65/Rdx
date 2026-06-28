import { useRef, useEffect } from 'react'
import { countUp } from '../utils/animations'
import './StatCard.css'

interface StatCardProps {
  label: string
  value: number
  icon?: string
  trend?: number
  color?: 'primary' | 'success' | 'warning' | 'danger'
}

const StatCard = ({ label, value, icon, trend, color = 'primary' }: StatCardProps) => {
  const valueRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      countUp(valueRef.current, value, 0.8)
    }, 100)

    return () => clearTimeout(timer)
  }, [value])

  return (
    <div className={`stat-card stat-card--${color}`}>
      {icon && <div className="stat-card__icon">{icon}</div>}
      <div className="stat-card__content">
        <div className="stat-card__label">{label}</div>
        <div className="stat-card__value" ref={valueRef}>
          {value}
        </div>
        {trend !== undefined && (
          <div className={`stat-card__trend ${trend >= 0 ? 'positive' : 'negative'}`}>
            {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </div>
        )}
      </div>
    </div>
  )
}

export default StatCard
