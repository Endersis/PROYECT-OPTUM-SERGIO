import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import React, { useState, forwardRef, useImperativeHandle } from "react";

const InboundConnectionForm = forwardRef((props, ref) => {
  const { handleClose, handleSaveDialog, open } = props;

  const [connectionData, setConnectionData] = useState({
    optumDestinationIpPrivate: "",
    optumDestinationIpPublic: "",
    partnerSourceIpPublic: "",
    partnerSourceIpPrivate: "",
    protocol: "",
    ports: "",
    description: "",
  });
  useImperativeHandle(ref, () => ({
    loadData (connectionData){
      setConnectionData(connectionData);
    },
    resetData() {
      setConnectionData({
        optumDestinationIpPrivate: "",
        optumDestinationIpPublic: "",
        partnerSourceIpPublic: "",
        partnerSourceIpPrivate: "",
        protocol: "",
        ports: "",
        description: "",
      });
    },
  }));

  return (
    <div>
      <Dialog handleClose={handleClose} open={open}>
        <DialogTitle className="dialog-content" px={6}>
          <Typography variant="h6" >
            New Inbound Connection
          </Typography>
        </DialogTitle>
        <DialogContent mt={-4}>
          <Box className="boxPop-private">
            <Typography
              variant="h7"
              pt={4}
              pb={1}
              className="private-connectionText"
            >
              {" "}
              Private connection
            </Typography>
            <Stack
              className="stack-protocol"
              direction={{ xs: "column", sm: "row" }}
            >
              <TextField
                name="partnerSourceIpPrivate"
                label="Partner Source IPs"
                multiline
                rows={4}
                variant="filled"
                value={connectionData.partnerSourceIpPrivate}
                onChange={(e) =>
                  setConnectionData({
                    ...connectionData,
                    partnerSourceIpPrivate: e.target.value,
                  })
                }
              />

              <TextField
                name="optumDestinationIpPrivate"
                label="Optum Source IPs"
                multiline
                rows={4}
                variant="filled"
                value={connectionData.optumDestinationIpPrivate}
                onChange={(e) =>
                  setConnectionData({
                    ...connectionData,
                    optumDestinationIpPrivate: e.target.value,
                  })
                }
              />
            </Stack>
          </Box>

          <Box  pt={4}>
            <Typography
              variant="h7"
              pt={4}
              pb={1}
             
            >
              {" "}
              Public connection
            </Typography>
            <Stack
    
              direction={{ xs: "column", sm: "row" }}
            >
              <TextField
                name="PartnerSourcePublic"
                label="Partner Source IPs"
                multiline
                rows={4}
                variant="filled"
                value={connectionData.partnerSourceIpPublic}
                onChange={(e) =>
                  setConnectionData({
                    ...connectionData,
                    partnerSourceIpPublic: e.target.value,
                  })
                }
              />

              <TextField
                name="OptumDestinationPublic"
                label="Optum Source IPs"
                multiline
                rows={4}
                variant="filled"
                value={connectionData.optumDestinationIpPublic}
                onChange={(e) =>
                  setConnectionData({
                    ...connectionData,
                    optumDestinationIpPublic: e.target.value,
                  })
                }
              />
            </Stack>
          </Box>

          <Stack
       
            direction={{ xs: "column", sm: "row" }}
             py= {4}
          >
            <TextField
              autoFocus
              margin="dense"
              name="protocol"
              label="protocol"
              fullWidth
              variant="standard"
              value={connectionData.protocol}
              onChange={(e) =>
                setConnectionData({
                  ...connectionData,
                  protocol: e.target.value,
                })
              }
            />

            <TextField
              autoFocus
              margin="dense"
              name="Port"
              label="Port"
              fullWidth
              variant="standard"
              value={connectionData.ports}
              onChange={(e) =>
                setConnectionData({ ...connectionData, ports: e.target.value })
              }
            />
          </Stack>

          <Box pt={4}>
            <TextField
              name="description"
              label="description"
              multiline
              rows={4}
              variant="filled"
              fullWidth
              type="text"
              value={connectionData.description}
              onChange={(e) =>
                setConnectionData({
                  ...connectionData,
                  description: e.target.value,
                })
              }
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={() => handleSaveDialog(connectionData)}>OK</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
});
export default InboundConnectionForm;
