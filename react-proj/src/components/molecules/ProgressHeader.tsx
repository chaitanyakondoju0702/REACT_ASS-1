import { Box } from "@mui/material";
import StepItem from "./StepItem";
import Logo from "../atoms/logo";

const ProgressHeader = () => {
  return (
    <Box
      sx={{
        mb: 5,
      }}
    >
    <Box sx={{ mb: 4 }}>
    <Logo />
    </Box>
     

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <StepItem
          title="Your Business"
          active={true}
        />

        <StepItem
          title="Business Activity"
          active={false}
        />

        <StepItem
          title="Your Details"
          active={false}
        />
      </Box>
    </Box>
  );
};

export default ProgressHeader;