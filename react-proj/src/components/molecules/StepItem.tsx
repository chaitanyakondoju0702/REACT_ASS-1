import { Box, Typography } from "@mui/material";

interface StepItemProps {
  title: string;
  active: boolean;
}

const StepItem = ({ title, active }: StepItemProps) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1,
      }}
    >
      <Box
        sx={{
          width: 10,
          height: 10,
          borderRadius: "50%",
          bgcolor: active ? "#1976d2" : "#bdbdbd",
        }}
      />

      <Typography>{title}</Typography>
    </Box>
  );
};

export default StepItem;