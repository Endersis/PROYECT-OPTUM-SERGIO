import React, { forwardRef, useImperativeHandle, useState } from 'react'
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField, Typography } from '@mui/material'
 const OutboundConnectionForm = forwardRef((props, ref) => {
  const {handleClose, handleSaveDialog, open} = props;

  const [connectionData, setConnectionData] = useState({
    OptumSourceIpPublic: "",
    OptumSourceIpPrivate: "",
    PartnerDestinationIpPublic: "",
    PartnerDestinationIpPrivate: "",
    Protocol: "",
    Ports: "",
    Description: "",
  });
 useImperativeHandle(ref,()=>({
  loadData: (connectionData) =>{
    console.log("connection data",connectionData)
    setConnectionData({
      ...connectionData
    });


  },
  resetData(){
    setConnectionData({
      OptumSourceIpPublic: "",
      OptumSourceIpPrivate: "",
      PartnerDestinationIpPublic: "",
      PartnerDestinationIpPrivate: "",
      Protocol: "",
      Ports: "",
      Description: "",
    });
  }

 }))
  
return (
  <div>
     <Dialog open={open} onClose={handleClose}>
      <DialogTitle className="Dialog-Content" px= {6}>
        <Typography variant="h6" className="Tex-DialogTittle">
          New Outbound Connection
        </Typography>
      </DialogTitle>
      <DialogContent  mt= {-4} >
        <Box className="BoxPop-Private">
          <Typography
            variant="h7"
             pt= {4} pb= {1} 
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
             
              name="PartnerDestinationIpPrivate"
              label="Partner Destination IPs"
              multiline
              rows={4}
              variant="filled"
              value={connectionData.PartnerDestinationIpPrivate}
              onChange={(e) =>
                setConnectionData({
                  ...connectionData,
                  PartnerDestinationIpPrivate: e.target.value,
                })
              }
            />

            <TextField
              name="OptumSourceIpPrivate"
              label="Optum Source IPs"
              multiline
              rows={4}
              variant="filled"
              value={connectionData.OptumSourceIpPrivate}
              onChange={(e) =>
                setConnectionData({
                  ...connectionData,
                  OptumSourceIpPrivate: e.target.value,
                })
              }
            />
          </Stack>
        </Box>

        <Box className="BoxPop-Private" pt = {4} >
          <Typography
            variant="h7"
             pt= {4} pb= {1}  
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
       
              name="PartnerDestinationPublic"
              label="Partner Destination IPs"
              multiline
              rows={4}
              variant="filled"
              value={connectionData.PartnerDestinationIpPublic}
              onChange={(e) =>
                setConnectionData({
                  ...connectionData,
                  PartnerDestinationIpPublic: e.target.value,
                })
              }
            />

            <TextField
              name="OptumSourcePublic"
              label="Optum Source IPs"
              multiline
              rows={4}
              variant="filled"
              value={connectionData.OptumSourceIpPublic}
              onChange={(e) =>
                setConnectionData({
                  ...connectionData,
                  OptumSourceIpPublic: e.target.value,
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
            maxRows={2}
            fullWidth
            variant="standard"
            value={connectionData.Protocol}
            onChange={(e) =>
              setConnectionData({ ...connectionData, Protocol: e.target.value })
            }
          />

          <TextField
            autoFocus
            multiline
            margin="dense"
            name="Port"
            label="Port"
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
              setConnectionData({ ...connectionData, Description: e.target.value })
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
)
})

export default OutboundConnectionForm;