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
import OutboundConnections from "./OutboundConnections";

function ConnectionTable() {
  const [showInboundTable, setShowInboundTable] = useState();
  const [showOutboundTable, setShowOutboundTable] = useState();

  const handleClickOpen = (e) => {
    setShowInboundTable(e.target.checked);
  };

  const handleOut = (e) => {
    setShowOutboundTable(e.target.checked);
  };

  return (
    <>
      <Box sx={{ my: 0, ml: 0, mr: 0 }} className="Container-Connections">
        <Box sx={{ m: 0 }}>
          <h1 className="text-Connection">Connections</h1>
        </Box>
      </Box>

      <Box my={4}>
        <RadioGroup row className="connection-checkbox" mb={4}>
          <FormGroup>
            <FormControlLabel
             
              control={
                <Checkbox
                  checked={showInboundTable}
                  py={0}
                  pr={2}
                  onChange={(e) => handleClickOpen(e)}
                />
              }
              label="Inbound Connection"
            />
          </FormGroup>
          <FormGroup>
            <FormControlLabel
              
              control={
                <Checkbox
                  onChange={(e) => handleOut(e)}
                  checked={showOutboundTable}
                  py={0}
                  pr={2}
                />
              }
              label="Outbound Connection"
            />
          </FormGroup>
        </RadioGroup>
        <Stack direction="column" className="crud">
          <Box onClose={() => setShowInboundTable()}>
            {showInboundTable ? <InboundConnections /> : undefined}
          </Box>

          <Box onClose={() => setShowOutboundTable()}>
            {showOutboundTable ? <OutboundConnections /> : undefined}
          </Box>
        </Stack>
      </Box>
    </>
  );
}

export default ConnectionTable;
