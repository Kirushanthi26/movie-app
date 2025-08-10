import { useState } from "react";
import Hero from "./assets/hero.png";
import Search from "./components/Search";

export default function App() {
  const [search, setSearch] = useState<string>("");

  const handleSearch = (search: string) => {
    setSearch(search);
  };

  return (
    <main>
      <div className="pattern" />
      <div className="wrapper">
        <header>
          <img src={Hero} alt="Hero" />
          <h1>
            Find <span className="text-gradient">Movies</span> You'll Enjoy
            Without the Hassle
          </h1>
        </header>

        <Search onSearch={handleSearch} searchTerm={search} />
      </div>
    </main>
  );
}
