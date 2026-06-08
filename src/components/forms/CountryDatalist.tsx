import { useAppSelector } from '../../store/hooks';
import { selectCountries } from '../../store/countriesSlice';
import { COUNTRY_LIST_ID } from './formOptions';

export default function CountryDatalist() {
  const countries = useAppSelector(selectCountries);

  return (
    <datalist id={COUNTRY_LIST_ID}>
      {countries.map((country) => (
        <option key={country} value={country} />
      ))}
    </datalist>
  );
}
