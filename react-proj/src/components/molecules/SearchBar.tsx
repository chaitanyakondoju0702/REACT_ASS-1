import {
  Autocomplete,
  Box,
  TextField,
  Typography,
} from "@mui/material";

const companies = [
  "Zemoso Technologies Pvt Ltd",
  "Zentech Solutions Pvt Ltd",
  "ZedX Infotech Pvt Ltd",
  "Zeswe Solutions Pvt Ltd",
  "Zoom Technologies",
  "Zen Labs",
  "ZeroOne Systems",
  "Zebra Technologies",
  "Zenith Software",
  "Zigma Pvt Ltd",
];

const SearchBar = () => {
  return (
    <Box
      sx={{
        width: "100%",
      }}
    >
      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 1,
        }}
      >
        Search for your business
      </Typography>

      <Typography
        sx={{
          mb: 3,
          color: "gray",
        }}
      >
        Sole trader, freelancer or not registered with Companies House?
      </Typography>

      <Autocomplete
        fullWidth
        options={companies}
        renderInput={(params) => (
          <TextField
            {...params}
            placeholder="Search your business"
          />
        )}
        slotProps={{
          listbox: {
            sx: {
              maxHeight: 220,
            },
          },
        }}
      />
    </Box>
  );
};

export default SearchBar;