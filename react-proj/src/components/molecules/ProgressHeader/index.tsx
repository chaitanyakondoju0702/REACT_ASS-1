import Box from "@mui/material/Box";

import Logo from "../../atoms/Logo";
import StepItem from "../StepItem";

import {
  containerStyle,
  stepContainerStyle,
} from "./styles";

import {
  STEP_ONE,
  STEP_TWO,
  STEP_THREE,
} from "../../../utils/constants";

const ProgressHeader = () => {
  return (
    <Box sx={containerStyle}>

      <Logo />

      <Box sx={stepContainerStyle}>
        <StepItem
          title={STEP_ONE}
          active={true}
        />

        <StepItem
          title={STEP_TWO}
          active={false}
        />

        <StepItem
          title={STEP_THREE}
          active={false}
        />
      </Box>

    </Box>
  );
};

export default ProgressHeader;