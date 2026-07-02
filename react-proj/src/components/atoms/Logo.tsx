import logo from "../../assets/pocketpay-logo.png";

interface LogoProps {
  width?: number | string;
  height?: number | string;
}

const Logo = ({ width = 140, height = "auto" }: LogoProps) => {
  return (
    <img
      src={logo}
      alt="PocketPay Logo"
      style={{
        width,
        height,
        objectFit: "contain",
      }}
    />
  );
};

export default Logo;