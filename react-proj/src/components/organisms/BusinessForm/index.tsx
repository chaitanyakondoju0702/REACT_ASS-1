import Box from "@mui/material/Box";

import ProgressHeader from "../../molecules/ProgressHeader";
import SearchBar from "../../molecules/SearchBar/SearchBar";

import { containerStyle } from "./styles";

const BusinessForm = () => {
  return (
    <Box sx={containerStyle}>
      <ProgressHeader />

      <SearchBar />
    </Box>
  );
};

export default BusinessForm;