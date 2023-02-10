import { PickTrue } from "./ui/PickTrue";
import "./stylesTechnical.css";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import { Iplabel } from "./ui/AutoComplete";

export const VpnInformation = () => {
  return (
    <Box className="vpn-container">
      <Box className="title" sx={{ py: 4 }}>
        <Typography variant="H6" className="upper">
          VPN Profile
        </Typography>
        <Box className="box-hr" />
      </Box>
      <Box className="vpn-box">
        <div className="vpn-profile">
          <Typography variant="Subtitle1" className="typo-sub1">
            Optum
          </Typography>
          <TextField
            id="VPN Appliance"
            label="VPN Appliance"
            variant="standard"
            sx={{ width: "240px" }}
          />
          <Iplabel name="Primary Peer Address" />
          <Iplabel name="Secondary Peer Address" />
        </div>
        <div className="vpn-profile">
          <Typography variant="Subtitle1" className="typo-sub1">
            Costumer
          </Typography>
          <TextField
            id="VPN Appliance"
            label="VPN Appliance"
            variant="standard"
            sx={{ width: "240px" }}
          />
          <Iplabel name="Primary Peer Address" />
          <Iplabel name="Secondary Peer Address" />
        </div>
      </Box>
      <Box className="picktrue-box">
        <Typography variant="Body1" className="typo-sub1">
          Is this a DR connection?
        </Typography>
        <PickTrue />
      </Box>
      <Box className="picktrue-box">
        <Typography variant="Body1" className="typo-sub1">
          Is Peer behind a NAT?
        </Typography>
        <PickTrue />
      </Box>
    </Box>
  );
};
