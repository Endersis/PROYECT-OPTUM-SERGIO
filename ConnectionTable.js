import React, { useState } from "react";
import {
  Box,
  Checkbox,
  FormControlLabel,
  FormGroup,
  RadioGroup,
  Stack,


} from "@mui/material";
import "./connections.css";
import InboundConnections from "./InboundConnections";
import OutboundConnections  from "./OutboundConnections";

function ConnectionTable() {
  const [showInboundTable, setShowInboundTable] = useState(false);
  const [showOutboundTable, setShowOutboundTable] = useState(false);

  const handleClickOpen = (e) => {
    
    setShowInboundTable(e.target.checked);
    
  };

  const handleOut = (e) => {
    setShowOutboundTable(e.target.checked);
  };



  return (
    <>
    
    <Box sx={{ my: 0, ml: 0, mr: 0 }} className="Container-Connections">
        <Box sx={{ mt: -5 }}>
          <h1 className="text-Connection">Connections</h1>
        </Box>
      </Box>

      <Box my={4}>
        <RadioGroup className="connection-check-group" sx={{ py: 0, px: 0 }}>
          <FormGroup>
            <FormControlLabel
              sx={{ py: 0, pl: 4, pr: 0 }}
              className="CheckBox"
              control={
                <Checkbox
                  checked={showInboundTable}
                  sx={{ py: 0, pr: 2 }}
                  onChange={(e) => handleClickOpen(e)}
                  inputProps={{ "aria-label": "controlled" }}
                />
              }
              label="Inbound Connection"
            />
          </FormGroup>
          <FormGroup>
            <FormControlLabel
              className="CheckBox2"
              sx={{ py: 0, ml: -14, pr: 0 }}
              control={<Checkbox
                 onChange={(e) => handleOut(e)}
                  inputProps={{ "aria-label": "controlled" }}
                 Checked sx={{ py: 0, pr: 2 }} />}
              label="Outbound Connection"
            />
          </FormGroup>
        </RadioGroup>
      
      <Stack direction="column" className="crud" >          
      <Box open={showInboundTable} onClose={() => setShowInboundTable(false)}>
        {showInboundTable && <InboundConnections />}
      </Box>

      <Box out={showOutboundTable} onClose={() => setShowOutboundTable(false) }  >
        {showOutboundTable && <OutboundConnections />}
      </Box>
      </Stack>
      </Box>
    </>
  );
}


   
export default ConnectionTable