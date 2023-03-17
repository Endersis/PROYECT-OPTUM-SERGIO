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
import { useFormContext } from "../contexts/FormContext";

function ConnectionTable() {
  const { showInboundTable, setShowInboundTable } = useFormContext();
  const { showOutboundTable, setShowOutboundTable } = useFormContext();
  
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
          <RadioGroup  row className="connection-checkbox" mb={4}>
            <FormGroup>
              <FormControlLabel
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
                control={
                  <Checkbox
                    onChange={(e) => handleOut(e)}
                    inputProps={{ "aria-label": "controlled" }}
                    Checked
                    sx={{ py: 0, pr: 2 }}
                  />
                }
                label="Outbound Connection"
              />
            </FormGroup>
          </RadioGroup>
        <Stack direction="column" className="crud">
          <Box
            open={showInboundTable}
            onClose={() => setShowInboundTable(false)}
          >
            {showInboundTable && <InboundConnections />}
          </Box>

          <Box
            out={showOutboundTable}
            onClose={() => setShowOutboundTable(false)}
          >
            {showOutboundTable && <OutboundConnections />}
          </Box>
        </Stack>
      </Box>
    </>
  );
}

export default ConnectionTable;
