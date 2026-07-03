import Box from "@mui/material/Box";

interface StepIndicatorProps {
  active: boolean;
}

const StepIndicator = ({ active }: StepIndicatorProps) => {
  return (
    <Box
      sx={{
        width: 10,
        height: 10,
        borderRadius: "50%",
        backgroundColor: active ? "#1976d2" : "#BDBDBD",
      }}
    />
  );
};

export default StepIndicator;