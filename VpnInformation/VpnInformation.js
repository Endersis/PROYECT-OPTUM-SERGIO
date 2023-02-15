import PickTrue from "../ui/PickTrue";
import "./VpnInformation.css";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import IpLabel  from "../ui/IpLabel";

const VpnInformation = () => {
  return (
    <Box className="vpn-container">
      <Box className="title" py={4}>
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
            id="VPN Appliance Optum"
            label="VPN Appliance"
            variant="standard"
            sx={{ width: "240px" }}
          />
          <IpLabel name="Primary Peer Address" id="Primary Peer Address Optum"/>
          <IpLabel name="Secondary Peer Address" id="Secondary Peer Address Optum"/>
        </div>
        <div className="vpn-profile">
          <Typography variant="Subtitle1" className="typo-sub1">
            Costumer
          </Typography>
          <TextField
            id="VPN Appliance Costumer"
            label="VPN Appliance"
            variant="standard"
            sx={{ width: "240px" }}
          />
          <IpLabel name="Primary Peer Address" id="Primary Peer Address Costumer"/>
          <IpLabel name="Secondary Peer Address" id="Secondary Peer Address Costumer"/>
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

export default VpnInformation;