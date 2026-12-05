import { useState } from 'react'
import './CollectionSearch.css'

type CollectionSearchProps = {
  label: string
  onSearch: (query: string) => void
  disabled?: boolean
}

export default function CollectionSearch({ label, onSearch, disabled }: CollectionSearchProps) {
  const [value, setValue] = useState('')

  return (
    <form
      className="collection-search"
      role="search"
      aria-label={label}
      onSubmit={(event) => {
        event.preventDefault()
        onSearch(value.trim())
      }}
    >
      <input
        type="search"
        aria-label={label}
        placeholder={label}
        value={value}
        disabled={disabled}
        onChange={(event) => {
          const nextValue = event.target.value
          setValue(nextValue)
          if (!nextValue) onSearch('')
        }}
      />
      <button type="submit" disabled={disabled}>Search</button>
    </form>
  )
}
