import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import StepIndicator from "../../atoms/StepIndicator";
import { containerStyle } from "./styles";

interface StepItemProps {
  title: string;
  active: boolean;
}

const StepItem = ({ title, active }: StepItemProps) => {
  return (
    <Box sx={containerStyle}>
      <StepIndicator active={active} />

      <Typography>
        {title}
      </Typography>
    </Box>
  );
};

export default StepItem;