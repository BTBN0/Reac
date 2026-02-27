function SearchBar({ searchInputRef, onSearch }) {
  return (
    <div className="search-box">
      <input
        ref={searchInputRef}
        type="text"
        placeholder="Бараа хайх..."
        onChange={onSearch}
      />
    </div>
  );
}

export default SearchBar