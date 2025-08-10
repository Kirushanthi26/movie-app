import SearchIcon from "../assets/search.svg";

type SearchProps = {
  onSearch: (search: string) => void;
  searchTerm: string;
};

const Search = ({ onSearch, searchTerm }: SearchProps) => {
  return (
    <div className="search">
      <div>
        <img src={SearchIcon} alt="search" />
        <input
          type="text"
          placeholder="Search for a movie"
          value={searchTerm}
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>
    </div>
  );
};

export default Search;
