import'./connections.css'
import React from "react";
import ConnectionTable from './ConnectionTable'
import { Container } from '@mui/system';
import { Box } from '@mui/material';
function Connections() {
  return (
    <>   <Container fixed className="container-wrapper" py={12} px={12}>
        <Box className = "container-Inbound" mx={12}>      
        <ConnectionTable/>
        </Box>
        </Container>
        </>
    
  );
}

export default Connections;
