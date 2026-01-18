import { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import CountriesGrid from "./components/CountriesGrid";
import "./App.css"

const API_URL =
  "https://countries-search-data-prod-812920491762.asia-south1.run.app/countries";

function App() {
  const [countries, setCountries] = useState([]);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setCountries(data))
      .catch((error) => console.error("Error fetching countries:", error));
  }, []);

  const filteredCountries = countries.filter(
  (country) =>
    country.common &&
    country.common.toLowerCase().includes(searchText.toLowerCase())
);

  

  return (
    <div>
      <SearchBar onSearch={setSearchText} />
      <CountriesGrid countries={filteredCountries} />
    </div>
  );
}

export default App;
