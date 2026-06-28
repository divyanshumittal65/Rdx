import { useDispatch } from 'react-redux'
import { setSearchTerm } from '../redux/employeeSlice'
import './SearchBar.css'

const SearchBar = () => {
  const dispatch = useDispatch()

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchTerm(e.target.value))
  }

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search by name or email..."
        onChange={handleSearch}
        className="search-input"
      />
    </div>
  )
}

export default SearchBar
