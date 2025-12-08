import React from "react";
import Image from "next/image";
import { Typography, Box } from "@mui/material";
import { colors } from "@/styles/colors";
//import { marutiLogoPath } from "@/lib/assets";

const Footer = () => {
  return (
    <Box
      sx={{
        height: "37px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <Typography fontSize={13} color={colors.textGrey} lineHeight="16.8px" fontWeight={500}>
        powered by
      </Typography>
      <Image
        height={20}
        width={153}
        src={"/maruti-logo.svg"}
        //src={marutiLogoPath}
        alt="Maruti Logo"
      />
    </Box>
  );
};

export default Footer;
