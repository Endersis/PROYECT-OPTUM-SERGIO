import "./ActionButtons.css";
import { Container } from "@mui/system";
import { Box } from "@mui/system";
import React from "react";
import PushConfig from "./PushConfig/PushConfig";
import FirewallRules from "./FWrules/FWrules";


const ActionButtons = () => {
  return (
      <Box className="principal-box" py={3.75} px={12.5}>
        <h2 className="box-h2">VPN ECC Builder</h2>
        <Box className="buttons-box">
            <FirewallRules/>
            <PushConfig/>
        </Box>
      </Box>
  );
};

export default ActionButtons;
