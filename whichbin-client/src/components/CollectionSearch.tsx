import { FiSearch, FiX } from 'react-icons/fi'
import './CollectionSearch.css'

type CollectionSearchProps = {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  disabled?: boolean
}

export default function CollectionSearch({
  label,
  value,
  onChange,
  placeholder = label,
  disabled,
}: CollectionSearchProps) {
  return (
    <form
      className="collection-search"
      role="search"
      aria-label={label}
      onSubmit={(event) => event.preventDefault()}
    >
      <FiSearch className="collection-search-icon" aria-hidden="true" />
      <input
        type="text"
        role="searchbox"
        className="collection-search-input"
        aria-label={label}
        placeholder={placeholder}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
      />
      {value && (
        <button
          type="button"
          className="collection-search-clear"
          onClick={() => onChange('')}
          disabled={disabled}
          aria-label="Clear search text"
        >
          <FiX aria-hidden="true" />
        </button>
      )}
    </form>
  )
}
