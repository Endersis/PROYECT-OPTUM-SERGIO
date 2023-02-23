import { Drawer, Box, Button, Typography } from "@mui/material";
import { useState } from "react";
import "./PushConfig.css";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import { TextField } from "@mui/material";

const PushConfig = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  return (
    <>
      <Button
        variant="contained"
        color="secondary"
        sx={{ borderRadius: 6.25 }}
        onClick={() => setIsDrawerOpen(true)}
      >
        PUSH CONFIG
      </Button>
      <Drawer
        anchor="right"
        open={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      >
        <Box  role="presentation" p={6} className="window-box">
          <Box className="drawer-box">
            <Box className="title-box">
              <Typography variant="h4" className="title-h4">
                Verify Configuration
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
                <Button disableElevation variant="contained" color="inherit">Export Config</Button>
                <Button variant="contained" color="primary">Push Config</Button>
              </Box>
            </Box>
            <Box>
              <TextField
                id="filled-multiline-static"
                multiline
                sx={{width: "435px", height:"100%"}}
                rows={80}
                defaultValue="Hola como estas"
                variant="filled"
              />
            </Box>
          </Box>
        </Box>
      </Drawer>
    </>
  );
};

export default PushConfig;
