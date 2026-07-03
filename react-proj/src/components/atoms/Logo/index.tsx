import Box from "@mui/material/Box";
import logo from "../../../assets/pocketpay-logo.png";

const Logo = () => {
  return (
    <Box
      component="img"
      src={logo}
      alt="PocketPay Logo"
      sx={{
        width: 160,
        height: "auto",
      }}
    />
  );
};

export default Logo;