import CountryCard from "./CountryCard";

function CountriesGrid({ countries }) {
  return (
    <div className="countriesContainer">
      {countries.map((country) => (
        <CountryCard key={country.common} country={country} />
      ))}
    </div>
  );
}

export default CountriesGrid;
