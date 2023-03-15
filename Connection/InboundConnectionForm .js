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
    OptumDestinationIpPrivate: "",
    OptumDestinationIpPublic: "",
    PartnerSourceIpPublic: "",
    PartnerSourceIpPrivate: "",
    Protocol: "",
    Ports: "",
    Description: "",
  });
  useImperativeHandle(ref, () => ({
    loadData: (connectionData) => {
      console.log("connection data", connectionData);
      setConnectionData({
        ...connectionData,
      });
    },
    resetData() {
      setConnectionData({
        OptumDestinationIpPrivate: "",
        OptumDestinationIpPublic: "",
        PartnerSourceIpPublic: "",
        PartnerSourceIpPrivate: "",
        Protocol: "",
        Ports: "",
        Description: "",
      });
    },
  }));

  return (
    <>
      <Dialog handleClose={handleClose} open={open}>
        <DialogTitle className="Dialog-Content" px={6}>
          <Typography variant="h6" >
            New Inbound Connection
          </Typography>
        </DialogTitle>
        <DialogContent mt={-4}>
          <Box className="BoxPop-Private">
            <Typography
              variant="h7"
              pt={4}
              pb={1}
              className="Private-ConnectionText"
            >
              {" "}
              Private connection
            </Typography>
            <Stack
              className="stack-Protocol"
              direction={{ xs: "column", sm: "row" }}
            >
              <TextField
                name="PartnerSourceIpPrivate"
                label="Partner Source IPs"
                multiline
                rows={4}
                variant="filled"
                value={connectionData.PartnerSourceIpPrivate}
                onChange={(e) =>
                  setConnectionData({
                    ...connectionData,
                    PartnerSourceIpPrivate: e.target.value,
                  })
                }
              />

              <TextField
                name="OptumDestinationIpPrivate"
                label="Optum Destination IPs"
                multiline
                rows={4}
                variant="filled"
                value={connectionData.OptumDestinationIpPrivate}
                onChange={(e) =>
                  setConnectionData({
                    ...connectionData,
                    OptumDestinationIpPrivate: e.target.value,
                  })
                }
              />
            </Stack>
          </Box>

          <Box className="BoxPop-Private" pt={4}>
            <Typography
              variant="h7"
              pt={4}
              pb={1}
              className="Public-ConnectionText"
            >
              {" "}
              Public connection
            </Typography>
            <Stack
              className="stack-Protocol"
              direction={{ xs: "column", sm: "row" }}
            >
              <TextField
                name="PartnerSourcePublic"
                label="Partner Source IPs"
                multiline
                rows={4}
                variant="filled"
                value={connectionData.PartnerSourceIpPublic}
                onChange={(e) =>
                  setConnectionData({
                    ...connectionData,
                    PartnerSourceIpPublic: e.target.value,
                  })
                }
              />

              <TextField
                name="OptumDestinationPublic"
                label="Optum Destination IPs"
                multiline
                rows={4}
                variant="filled"
                value={connectionData.OptumDestinationIpPublic}
                onChange={(e) =>
                  setConnectionData({
                    ...connectionData,
                    OptumDestinationIpPublic: e.target.value,
                  })
                }
              />
            </Stack>
          </Box>

          <Stack
            className="stack-Protocol"
            direction={{ xs: "column", sm: "row" }}
            sx={{ py: 4 }}
          >
            <TextField
              autoFocus
              margin="dense"
              name="Protocol"
              label="Protocol"
              fullWidth
              variant="standard"
              value={connectionData.Protocol}
              onChange={(e) =>
                setConnectionData({
                  ...connectionData,
                  Protocol: e.target.value,
                })
              }
            />

            <TextField
              multiline
              autoFocus
              margin="dense"
              name="Port"
              label="Port"
              maxRows={2}
              fullWidth
              variant="standard"
              value={connectionData.Ports}
              onChange={(e) =>
                setConnectionData({ ...connectionData, Ports: e.target.value })
              }
            />
          </Stack>

          <Box pt={4}>
            <TextField
              name="Description"
              label="Description"
              multiline
              rows={4}
              variant="filled"
              fullWidth
              type="text"
              value={connectionData.Description}
              onChange={(e) =>
                setConnectionData({
                  ...connectionData,
                  Description: e.target.value,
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
    </>
  );
});
export default InboundConnectionForm;
