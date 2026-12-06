function SearchBar() {
  return (
    <div className="search-box">
      <input
        type="text"
        placeholder="Job title, skill or company"
      />

      <input
        type="text"
        placeholder="Location"
      />

      <button>
        Search Jobs
      </button>
    </div>
  );
}

export default SearchBar;