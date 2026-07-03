import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import SearchInput from "../../atoms/SearchInput";

import {
  containerStyle,
  titleStyle,
} from "./styles";

import {
  PAGE_TITLE,
  PAGE_DESCRIPTION,
} from "../../../utils/constants";

const SearchBar = () => {
  return (
    <Box sx={containerStyle}>

      <Typography
        variant="h4"
        sx={titleStyle}
      >
        {PAGE_TITLE}
      </Typography>

      <Typography
        variant="body1"
        color="text.secondary"
      >
        {PAGE_DESCRIPTION}
      </Typography>

      <SearchInput />

    </Box>
  );
};

export default SearchBar;