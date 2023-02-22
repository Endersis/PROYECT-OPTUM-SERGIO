import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField, Typography } from '@mui/material'
import React from 'react'

export default function InboundConnectionForm (props) {
  const {handleCloseDialog, formDataDialog,setFormData,handleSaveDialog, open} = props;

  return (
    <div>
        <Dialog handleClose={handleCloseDialog}  open={open} >
        <DialogTitle className="Dialog-Content" px= {6}>
          <Typography variant="h6" className="Tex-DialogTittle">
            New Inbound Connection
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
               
                name="PartnerSourceIpPrivate"
                label="Partner Source IPs"
                multiline
                rows={4}
                variant="filled"
                value={formDataDialog.PartnerSourceIpPrivate}
                onChange={(e) =>
                  setFormData({
                    ...formDataDialog,
                    PartnerSourceIpPrivate: e.target.value,
                  })
                }
              />

              <TextField
                name="OptumDestinationIpPrivate"
                label="Optum Source IPs"
                multiline
                rows={4}
                variant="filled"
                value={formDataDialog.OptumDestinationIpPrivate}
                onChange={(e) =>
                  setFormData({
                    ...formDataDialog,
                    OptumDestinationIpPrivate: e.target.value,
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
         
                name="PartnerSourcePublic"
                label="Partner Source IPs"
                multiline
                rows={4}
                variant="filled"
                value={formDataDialog.PartnerSourceIpPublic}
                onChange={(e) =>
                  setFormData({
                    ...formDataDialog,
                    PartnerSourceIpPublic: e.target.value,
                  })
                }
              />

              <TextField
                name="OptumDestinationPublic"
                label="Optum Source IPs"
                multiline
                rows={4}
                variant="filled"
                value={formDataDialog.OptumDestinationIpPublic}
                onChange={(e) =>
                  setFormData({
                    ...formDataDialog,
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
              value={formDataDialog.Protocol}
              onChange={(e) =>
                setFormData({ ...formDataDialog, Protocol: e.target.value })
              }
            />

            <TextField
              autoFocus
              margin="dense"
              name="Port"
              label="Port"
              fullWidth
              variant="standard"
              value={formDataDialog.Ports}
              onChange={(e) =>
                setFormData({ ...formDataDialog, Ports: e.target.value })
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
              value={formDataDialog.Description}
              onChange={(e) =>
                setFormData({ ...formDataDialog, Description: e.target.value })
              }
            />
          </Box>
        </DialogContent>
        <DialogActions >
          <Button  onClick={handleCloseDialog}>Cancel</Button>
          <Button onClick={handleSaveDialog}>OK</Button>
        </DialogActions>
      </Dialog>
      
    </div>
  )
}
