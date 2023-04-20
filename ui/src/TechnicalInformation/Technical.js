import "./stylesTechnical.css";
import Box from "@mui/material/Box";
import IKEform from "./IKEform/IKEform";
import VpnInformation from "./VpnInformation/VpnInformation";
import IPSecForm from "./IPSecForm/IPSecForm";


const TechnicalInformation = () => {

  return (
        <Box className="technical-container" py={12} px={6}>
          <Box px={6}>
            <div>
              <h2>Technical Information</h2>
            </div>
          </Box>
          <Box className="form-box" p={6}>
            <VpnInformation/>
            <Box className="ipIke-container">
              
              <IKEform/>
              <IPSecForm/>
            </Box>
          </Box>
        </Box>
  );
};

export default TechnicalInformation;