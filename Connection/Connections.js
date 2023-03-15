import'./connections.css'
import React from "react";
import ConnectionTable from './ConnectionTable'
import { Box } from '@mui/material';
function Connections() {
  return (
        <Box fixed className="Container-wrapper" sx ={{p:12}}>
          <Box className = "container-Inbound" >      
            <ConnectionTable/>
          </Box>
        </Box> 
  );
}

export default Connections;
