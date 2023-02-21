import React, { Component, useEffect, useState } from "react";
import {
  Box,
  Checkbox,
  FormControlLabel,
  FormGroup,
  RadioGroup,
  Stack,


} from "@mui/material";
import "./ComponentsConnection.css";
import { Crud } from "./Crud";
import { CrudOut } from "./CrudOut";

function ConnectionTable() {
  const [showInboundTable, setShowInboundTable] = useState(false);
  const [out, setOut] = useState(false);
  const handleClickOpen = (e) => {
    
    setShowInboundTable(e.target.checked);
  };

  const handleOut = (e) => {
    setOut(e.target.checked);
  };

  const handleOutClose = () => {
    setOut(false);
  };
  

  return (
    <>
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
        {showInboundTable && <Crud />}
      </Box>

      <Box out={out} onClose={handleOutClose}  >
        {out && <CrudOut />}
      </Box>
      </Stack>
      </Box>
    </>
  );
}


export const InboundConnections = () => {
  return (
    <div>
      <Box sx={{ my: 0, ml: 0, mr: 0 }} className="Container-Connections">
        <Box sx={{ mt: -5 }}>
          <h1 className="text-Connection">Connections</h1>
        </Box>
      </Box>
      <ConnectionTable />
    </div>
  );
};


