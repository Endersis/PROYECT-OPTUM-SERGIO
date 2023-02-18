import { useState, useEffect } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Fab,
  Stack,
  TableBody,
  TableCell,
  TextField,
  Typography,
  TableRow,
  TablePagination,
  Table,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import ClearIcon from "@mui/icons-material/Clear";
import EditIcon from "@mui/icons-material/Edit";
import "./ComponentsConnection.css";

export function CrudOut() {
  const [page, setPage] = useState(2);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [itemIdToDelete, setItemIdToDelete] = useState(null);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };
  //hooks del table pagination

  const [openDialog, setOpenDialog] = useState(false);
  const [data, setData] = useState([]);
  const [formData, setFormData] = useState({
    OptumDestinationIpPrivate: "",
    OptumDestinationIpPublic: "",
    PartnerSourceIpPublic: "",
    PartnerSourceIpPrivate: "",
    Protocol: "",
    Ports: "",
    Description: "",
  });
  const [open, setOpen] = useState(false);
  const [connection, setConnection] = useState(true);

  const handleConnection = () => {
    setConnection(true);
  };

  const handleClose = () => {
    setOpen(false);
  };
  const handleOpenDialog = () => {
    setOpenDialog(true);
  };

  const handleCloseOpenDialog = () => {
    setOpenDialog(false);
  };
  const handleSave = () => {
    if (formData.id) {
      const index = data.findIndex((item) => item.id === formData.id);
      const newData = [...data];
      newData[index] = formData;
      setData(newData);
    } else {
      setData([...data, { ...formData, id: Date.now() }]);
    }
    setOpen(false);
  };

  const handleAdd = () => {
    setFormData({
      OptumDestinationIpPrivate: "",
      OptumDestinationIpPublic: "",
      PartnerSourceIpPublic: "",
      PartnerSourceIpPrivate: "",
      Protocol: "",
      Ports: "",
      Description: "",
    });
    setOpen(true);
    setConnection(false);
  };

  const handleEdit = (id) => {
    const index = data.findIndex((item) => item.id === id);
    setFormData(data[index]);
    setOpen(true);
  };

  const handleDelete = (id) => {
   
    setItemIdToDelete(id);
  setOpenDialog(true);
};
const handleConfirmClick = () => {

 setData(data.filter((item) => item.id !== itemIdToDelete));
setOpenDialog(false);
};

  return (
    <div>
        <Box >
      <Box className="Barra-Ind" sx={{ pr: 10 }}>
        <Typography className="h1-outbound">OUTBOUND CONNECTIONS</Typography>
        <Box className="addButton">
          <Fab
            onClick={handleAdd}
            size="small"
            color="primary"
            aria-label="add"
          >
            <AddIcon />
          </Fab>
        </Box>
      </Box>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle className="Dialog-Content" sx={{ px: 6 }}>
          <Typography variant="h6" className="Tex-DialogTittle">
            New Outbound Connection
          </Typography>
        </DialogTitle>
        <DialogContent sx={{ mt: -4 }}>
          <Box className="BoxPop-Private">
            <Typography
              variant="h7"
              sx={{ pt: 4, pb: 1 }}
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
                sx={{ py: 0, px: 0 }}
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

          <Box className="BoxPop-Private" sx={{ pt: 4 }}>
            <Typography
              variant="h7"
              sx={{ pt: 4, pb: 1 }}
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
                sx={{ py: 0, px: 0 }}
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
              sx={{ py: 0, px: 0 }}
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

          <Box sx={{ pt: 4 }}>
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
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSave}>OK</Button>
        </DialogActions>
      </Dialog>

      <TableRow className="Box-Table" direction={{ xs: "column", sm: "row" }}>
        <TableCell className="Text-Table" sx={{ pt: 4, pb: 6, pl: 4, pr: 4 }}>
          <h1 className="Typography">Partner source IP (Public)</h1>
        </TableCell>

        <TableCell className="Text-Table" sx={{ pt: 4, pb: 6, pl: 4, pr: 4 }}>
          <h1 className="Typography">Partner Source IP (Private)</h1>
        </TableCell>

        <TableCell className="Text-Table" sx={{ pt: 4, pb: 6, pl: 4, pr: 4 }}>
          <Typography variant="h7" component="h7" className="Typography2">
            Optum Destination IP (Public)
          </Typography>
        </TableCell>

        <TableCell className="Text-Table" sx={{ pt: 4, pb: 6, pl: 4, pr: 4 }}>
          <Typography variant="h7" component="h7" className="Typography2">
            Optum Destination IP (Private)
          </Typography>
        </TableCell>

        <TableCell className="Text-Table" sx={{ pt: 4, pb: 6, pl: 4, pr: 4 }}>
          <Typography variant="h7" component="h7" className="Typography3">
            Protocol
          </Typography>
        </TableCell>

        <TableCell className="Text-Table" sx={{ pt: 4, pb: 6, pl: 4, pr: 4 }}>
          <Typography variant="h7" component="h7" className="Typography3">
            Ports
          </Typography>
        </TableCell>

        <TableCell className="Text-Table" sx={{ pt: 4, pb: 6, pl: 4, pr: 4 }}>
          <Typography variant="h7" component="h7" className="Typography3">
            Descriptions
          </Typography>
        </TableCell>

        <TableCell className="Text-Table" sx={{ pt: 4, pb: 6, pl: 4, pr: 4 }}>
          <Typography variant="h7" component="h7" className="Typography3">
            Actions
          </Typography>
        </TableCell>
      </TableRow>

      <TableBody>
        {data.map((item) => (
          <TableRow className="Table-Row" key={item.id}>
            <TableCell>{item.OptumDestinationIpPrivate}</TableCell>
            <TableCell>{item.OptumDestinationIpPublic}</TableCell>
            <TableCell>{item.PartnerSourceIpPublic}</TableCell>
            <TableCell>{item.PartnerSourceIpPrivate}</TableCell>
            <TableCell>{item.Protocol}</TableCell>
            <TableCell>{item.Ports}</TableCell>
            <TableCell>{item.Description}</TableCell>
            <TableCell className="Actions-Crud">
              <Fab
                size="small"
                sx={{ p: 4 }}
                color="success"
                aria-label="Edit"
                onClick={() => handleEdit(item.id)}
              >
                <EditIcon />
              </Fab>

              <Fab
                size="small"
                sx={{ mx: 4 }}
                color="error"
                aria-label="Delete"
                onClick={() =>handleDelete(item.id)}
              >
                <ClearIcon />
              </Fab>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
      <Box connection={connection} onClose={handleConnection}>
        {connection && (
          <Table className="TableNo">
            <Box className="BoxNo-Connection" sx={{ py: 4, px: 4 }}>
              <Typography variant="h7" component="h7" className="NoConnection">
                No connections registered
              </Typography>
            </Box>
          </Table>
        )}
      </Box>

      <Table className="Box-Pagination" sx={{ ml: -6, mb: 60 }}>
        <TablePagination
          component="div"
          count={13}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Table>

      <Dialog open={openDialog} onClose={handleCloseOpenDialog}>
        <DialogTitle className="Dialog-Remove" sx={{ px: 6, py: 2, mb: -5 }}>
          Remove Connection
        </DialogTitle>
        <DialogContent className="Dialog-Remove-Content" sx={{ mb: -8 }}>
          <Typography className="Cancel-Connection">
            Are you sure to remove this connection?
          </Typography>
        </DialogContent>
        <DialogActions>
          {data.map((item) => (
            <>
              <Button onClick={handleCloseOpenDialog}>Cancel</Button>
              <Button onClick={handleConfirmClick}>OK</Button>
            </>
          ))}
        </DialogActions>
      </Dialog>
      </Box>
    </div>
  );
}
