import { Drawer, Box, Button, Typography } from "@mui/material";
import { useState } from "react";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import "./FWrules.css";
import { TextField } from "@mui/material";
import { saveAs } from "file-saver";
import { useFormContext } from "../../contexts/FormContext";

const FirewallRules = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [value, setValue] = useState("");
  
  const { ikeVersion } = useFormContext();
  const { thirdParty } = useFormContext();
  const { dataCenter } = useFormContext();
  const { costumerPrimary } = useFormContext();
  const { firewall } = useFormContext();
  const { ritm } = useFormContext();
  const { SUID } = useFormContext();
  const { connections } = useFormContext();
  const { outconnections } = useFormContext();
  const { showInboundTable } = useFormContext();
  const { showOutboundTable } = useFormContext();


  const createFile = () => {
      const blob = new Blob([value],{type: "text/plain;charset=utf-8"});
      saveAs(blob,ritm+SUID+".txt");
  }
  
  function FWrulesConfig(theObjet,properties){
      const connections = theObjet.map(theObjet => theObjet[properties]);
      let arrayValue=[];
      let auxArray = new Array();
      let value="";
        for (var i=0; i<connections.length; i++)
        {
          arrayValue.push(connections[i].trim().split('\n'));
        }
        for ( i=0; i<arrayValue.length; i++)
        {
          for (var n=0; n<arrayValue[i].length; n++)
          {
            auxArray.push(arrayValue[i][n]);
          }
        }
        let setSinRepetidos = new Set(auxArray);
        let arrayWO = Array.from(setSinRepetidos);
        for(i=0;i<arrayWO.length;i++){
          value = value +arrayWO[i].trim()+"\n";
        }
        console.log(value);
        return value;
  }

  function FWrulesConfigSUID(theObjet,properties,SUID){
    const connections = theObjet.map(theObjet => theObjet[properties]);
    let arrayValue=[];
    let auxArray = new Array();
    let value="";
      for (var i=0; i<connections.length; i++)
      {
        arrayValue.push(connections[i].trim().split('\n'));
      }
      for ( i=0; i<arrayValue.length; i++)
      {
        for (var n=0; n<arrayValue[i].length; n++)
        {
          auxArray.push(arrayValue[i][n]);
        }
      }
      let setSinRepetidos = new Set(auxArray);
      let arrayWO = Array.from(setSinRepetidos);
      for(i=0;i<arrayWO.length;i++){
        value = value+SUID+"_"+arrayWO[i].trim()+"\n"
      }
      console.log(value);
      return value;
}

  const FWrulesTextField = () => {
    return (
      "------------------------!!!!!!!!!!!!!------------------------"+
      "\nVersion: "+ikeVersion+
      "\nCostumer: "+thirdParty+
      "\nData Center: "+dataCenter+
      "\nPeer IP: "+costumerPrimary+
      "\nFirewall: "+firewall+
      "\nRITM Number: "+ritm+
      "\n------------------------!!!!!!!!!!!!!------------------------"+
      "\nADDING PEER IP TO THE VPN CUSTOMER GROUP"+
      "\nSo 1st need to add the Peer to "+firewall+"-ext01 and 02"+
      "\n\nSource Host && Source Address:\nN/A\n\nDestination Host && Destination Address && Service/Port && Protocol/AppID:\nSame as today\n\nSpecial Instructions"+
      "\nOn "+firewall+"-ext01 and 02 please add Peer address "+SUID+"_"+costumerPrimary+" to the VPN-customers group (NOT a new Rule)"+
      (showInboundTable?
      "\n**********************!!!!!!!!!!!!!!!***********************"+
      "\n******************INBOUND RULE*********************"+
      "\nSource Host: \n"+FWrulesConfigSUID(connections,'PartnerSourceIpPublic',SUID)+
      "\nSource Adreess: \n"+FWrulesConfig(connections,'PartnerSourceIpPublic')+
      "\nDestination Host && Destination Address:\n"+FWrulesConfig(connections,'OptumDestinationIpPublic')+
      "\nService/Port:\n"+FWrulesConfig(connections,'Ports')+
      "\nProtocol/AppID:\n"+FWrulesConfig(connections,'Protocol')+
      "\nOn "+firewall+"_int01 and 02 please add new inbound rule for "+SUID:"")+
      (showOutboundTable?
        "\n**********************!!!!!!!!!!!!!!!***********************"+
        "\n******************OUTBOUND RULE*********************"+
        "\nSource Host && Source Address: \n"+FWrulesConfig(outconnections,'OptumSourceIpPrivate')+
        "\nDestination Host : \n"+FWrulesConfigSUID(outconnections,'PartnerDestinationIpPublic',SUID)+
        "\nDestination Address : \n"+FWrulesConfig(outconnections,'PartnerDestinationIpPublic')+
        "\nService/Port:\n"+FWrulesConfig(outconnections,'Ports')+
        "\nProtocol/AppID:\n"+FWrulesConfig(outconnections,'Protocol')+
        "\n "+firewall+"_int01 and 02 please add new outbound rule for "+SUID+"\n":"")
      
    )
  }
  
  return (
    <>
      <Button
        color="inherit"
        sx={{ borderRadius: 6.25 }}
        onClick={() => {
            setIsDrawerOpen(true);
            setValue(FWrulesTextField());
        }}
      >
        EXPORT FW RULES
      </Button>
      <Drawer
        anchor="right"
        open={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      >
        <Box role="presentation" p={6} className="window-box">
          <Box className="drawer-box">
            <Box className="title-box">
              <Typography variant="h4" className="title-h4">
                Verify FW Rules
              </Typography>
              <Box className="close-box">
                <IconButton onClick={() => setIsDrawerOpen(false)}>
                  <CloseIcon />
                </IconButton>
              </Box>
            </Box>
            <Box className="div-buttons">
              <Typography variant="Body1" className="body-text">
                Please verify that the following information is correct.
              </Typography>
              <Box className="box-button">
                <Button 
                  variant="contained" 
                  color="primary"
                  onClick={ createFile }
                  >
                  EXPORT CONFIG
                </Button>
              </Box>
            </Box>
            <Box>
              <TextField
                id="filled-multiline-static"
                multiline
                sx={{width: "435px", height:"100%"}}
                rows={80}
                value={ value }
                onChange={ (e) =>setValue( e.target.value )}
                variant="filled"
              />
            </Box>
          </Box>
        </Box>
      </Drawer>
    </>
  );
};

export default FirewallRules;
