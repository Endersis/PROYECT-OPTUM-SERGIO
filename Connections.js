import'./ComponentsConnection.css'
import React from "react";
import { InboundConnections, OutboundConnections } from "./ComponentsConnection";
import { Container } from '@mui/system';
import { Box } from '@mui/material';
function Connections() {
  return (
    <>   <Container fixed className="Container-Principal" sx ={{py:12,px:12}}>
        <Box className = "container-Inbound" sx={{mx:12}}>      
        <InboundConnections/>
        </Box>
        </Container>
        </>
    
  );
}

export default Connections;
