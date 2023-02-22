import React from 'react'
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField, Typography } from '@mui/material'

export default function OutboundConnectionForm(props) {
    const {handleCloseDialog, formData,setFormData,handleSave, open} = props;

  return (
    <div>
       <Dialog open={open} onClose={handleCloseDialog}>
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
               
                name="PartnerSourceIpPrivate"
                label="Partner Source IPs"
                multiline
                rows={4}
                variant="filled"
                value={formData.PartnerSourceIpPrivate}
                onChange={(e) =>
                  setFormData({
                    ...formData,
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
                value={formData.OptumDestinationIpPrivate}
                onChange={(e) =>
                  setFormData({
                    ...formData,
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
                value={formData.PartnerSourceIpPublic}
                onChange={(e) =>
                  setFormData({
                    ...formData,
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
                value={formData.OptumDestinationIpPublic}
                onChange={(e) =>
                  setFormData({
                    ...formData,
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
              value={formData.Protocol}
              onChange={(e) =>
                setFormData({ ...formData, Protocol: e.target.value })
              }
            />

            <TextField
              autoFocus
              margin="dense"
              name="Port"
              label="Port"
              fullWidth
              variant="standard"
              value={formData.Ports}
              onChange={(e) =>
                setFormData({ ...formData, Ports: e.target.value })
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
              value={formData.Description}
              onChange={(e) =>
                setFormData({ ...formData, Description: e.target.value })
              }
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button onClick={handleSave}>OK</Button>
        </DialogActions>
      </Dialog>

    </div>
  )
}
