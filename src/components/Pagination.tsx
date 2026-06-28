import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../redux/store'
import { setCurrentPage } from '../redux/employeeSlice'
import './Pagination.css'

interface PaginationProps {
  itemsPerPage: number
  totalItems: number
}

const Pagination = ({ itemsPerPage, totalItems }: PaginationProps) => {
  const dispatch = useDispatch()
  const currentPage = useSelector(
    (state: RootState) => state.employees.currentPage
  )

  const totalPages = Math.ceil(totalItems / itemsPerPage)

  const handlePrevious = () => {
    if (currentPage > 1) {
      dispatch(setCurrentPage(currentPage - 1))
    }
  }

  const handleNext = () => {
    if (currentPage < totalPages) {
      dispatch(setCurrentPage(currentPage + 1))
    }
  }

  const handlePageClick = (page: number) => {
    dispatch(setCurrentPage(page))
  }

  const getPageNumbers = () => {
    const pages: (number | string)[] = []
    const maxVisible = 5

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      if (currentPage > 3) {
        pages.push(1, '...')
      }

      const start = Math.max(1, currentPage - 2)
      const end = Math.min(totalPages, currentPage + 2)

      for (let i = start; i <= end; i++) {
        pages.push(i)
      }

      if (currentPage < totalPages - 2) {
        pages.push('...', totalPages)
      }
    }

    return pages
  }

  if (totalPages <= 1) {
    return null
  }

  return (
    <div className="pagination">
      <button
        className="pagination-btn"
        onClick={handlePrevious}
        disabled={currentPage === 1}
      >
        ← Previous
      </button>

      <div className="pagination-numbers">
        {getPageNumbers().map((page, index) => (
          <button
            key={index}
            className={`pagination-number ${
              page === currentPage ? 'active' : ''
            } ${page === '...' ? 'ellipsis' : ''}`}
            onClick={() => typeof page === 'number' && handlePageClick(page)}
            disabled={page === '...'}
          >
            {page}
          </button>
        ))}
      </div>

      <button
        className="pagination-btn"
        onClick={handleNext}
        disabled={currentPage === totalPages}
      >
        Next →
      </button>

      <span className="pagination-info">
        Page {currentPage} of {totalPages}
      </span>
    </div>
  )
}

export default Pagination
