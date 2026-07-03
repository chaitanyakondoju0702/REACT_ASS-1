import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";

const companies = [
  "Zemoso Technologies",
  "Zentech Solutions",
  "ZedX Infotech",
  "Zeswe Solutions",
  "Zoom Tech",
  "Zigma Pvt Ltd",
  "Zen Labs",
  "ZeroOne Systems",
  "Zenith Software",
  "Zebra Technologies",
];

const SearchInput = () => {
  return (
    <Autocomplete
      options={companies}
      sx={{
        width: "100%",
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          placeholder="Search your business"
        />
      )}
    />
  );
};

export default SearchInput;