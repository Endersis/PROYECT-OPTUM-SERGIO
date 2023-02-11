import ButtonPython from "./ButtonPython";
import "./stylesTechnical.css";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import IKEform from "./IKEform";
import VpnInformation from "./VpnInformation";
import IPSecForm from "./IPSecForm";
import { spacing } from "@mui/system";


const TechnicalInformation = () => {

  return (
    <div>
      <Container disableGutters center>
        <Box className="technical-container" py={12} px={6}>
          <Box px={6}>
            <div>
              <h2>Technical Information</h2>
            </div>
          </Box>
          <Box className="form-container" p={6}>
            <VpnInformation/>
            <Box className="ipIke-container">
              <IPSecForm/>
              <IKEform/>
            </Box>
          </Box>
        </Box>
      </Container>
    </div>
  );
};

export default TechnicalInformation;