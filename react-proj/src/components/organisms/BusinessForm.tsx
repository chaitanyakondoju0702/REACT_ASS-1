import { Box } from "@mui/material";
import ProgressHeader from "../molecules/ProgressHeader";
import SearchBar from "../molecules/SearchBar";

const BusinessForm = () => {
  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "700px",
        mx: "auto",     
        mt: 5,          
        px: 2,         
      }}
    >
      <ProgressHeader />
      <SearchBar />
    </Box>
  );
};

export default BusinessForm;