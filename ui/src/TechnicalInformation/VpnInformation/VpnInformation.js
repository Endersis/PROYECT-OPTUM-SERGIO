import PickTrue from "../ui/PickTrue";
import "./VpnInformation.css";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import IpLabel  from "../ui/IpLabel";
import { useFormContext } from "../../contexts/FormContext";

const VpnInformation = () => {
  const { setOptumVPN } = useFormContext();
  const { optumPrimary,setOptumPrimary } = useFormContext();
  const { setOptumSecondary } = useFormContext();
  const { setCostumerVPN } = useFormContext();
  const { setCostumerPrimary } = useFormContext();
  const { setCostumerSecondary } = useFormContext();
  const { setDrconnection } = useFormContext();
  const { setBehindNAT } = useFormContext();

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
            onChange={(e)=>setOptumVPN(e.target.value)}
          />
          <IpLabel 
            name="Primary Peer Address" 
            id="Primary Peer Address Optum"  
            onChange={(value)=>setOptumPrimary(value)}
            value={optumPrimary}/>
          <IpLabel 
            name="Secondary Peer Address" 
            id="Secondary Peer Address Optum"
            onChange={(value)=>setOptumSecondary(value)}/>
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
            onChange={(e)=>setCostumerVPN(e.target.value)}
          />
          <IpLabel 
            name="Primary Peer Address" 
            id="Primary Peer Address Costumer"
            onChange={(value)=>setCostumerPrimary(value)}
             />
          <IpLabel 
            name="Secondary Peer Address"   
            id="Secondary Peer Address Costumer" 
            onChange={(value)=>setCostumerSecondary(value)}/>
        </div>
      </Box>
      <Box className="picktrue-box">
        <Typography variant="Body1" className="typo-sub1">
          Is this a DR connection?
        </Typography>
        <PickTrue onChange={(value) => setDrconnection(value)}/>
      </Box>
      <Box className="picktrue-box">
        <Typography variant="Body1" className="typo-sub1">
          Is Peer behind a NAT?
        </Typography>
        <PickTrue onChange={(value) => setBehindNAT(value)}/>
      </Box>
    </Box>
  );
};

export default VpnInformation;