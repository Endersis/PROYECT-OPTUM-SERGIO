import'./ComponentsConnection.css'
import React from "react";
import ConnectionTable from './ComponentsConnection'
import { Container } from '@mui/system';
import { Box } from '@mui/material';
function Connections() {
  return (
    <>   <Container fixed className="Container-wrapper" sx ={{py:12,px:12}}>
        <Box className = "container-Inbound" sx={{mx:12}}>      
        <ConnectionTable/>
        </Box>
        </Container>
        </>
    
  );
}

export default Connections;
