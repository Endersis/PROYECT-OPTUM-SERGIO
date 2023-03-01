import { useState, useRef } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Fab,
  TableBody,
  TableCell,
  Typography,
  TableRow,
  TablePagination,
  Table,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import ClearIcon from "@mui/icons-material/Clear";
import EditIcon from "@mui/icons-material/Edit";
import "./connections.css";
import InboundConnectionForm from "./InboundConnectionForm ";

function InboundConnections() {
  const [page, setPage] = useState(2);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [connectionIdToDelete, setConnectionIdToDelete] = useState(null);
  const inboundConnectionFormRef = useRef();

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };
  //hooks of table pagination

  const [openDialog, setOpenDialog] = useState(false);
  const [connections, setConnections] = useState([]);

  const [open, setOpen] = useState(false);
  const [openOut, setOpenOut] = useState(true);

  const handleConnection = () => {
    setOpenOut(true);
  };

  const handleCloseOpenDialog = () => {
    setOpenDialog(false);
  };
  const handleSave = (connectionData) => {
    if (connectionData.id) {
      const index = connections.findIndex(
        (connection) => connection.id === connectionData.id
      );
      const newData = [...connections];
      newData[index] = connectionData;
      setConnections(newData);
    } else {
      setConnections([...connections, { ...connectionData, id: Date.now() }]);
    }
    setOpen(false);
  };

  const handleAdd = () => {
    inboundConnectionFormRef.current.resetData();
    setOpen(true);

    setOpenOut(false);
  };

  const handleEdit = (id) => {
    const index = connections.findIndex((connection) => connection.id === id);
    inboundConnectionFormRef.current.loadData(connections[index]);
    setOpen(true);
  };

  const handleDelete = (id) => {
    setConnectionIdToDelete(id);
    setOpenDialog(true);
  };
  const handleConfirmClick = () => {
    setConnections(
      connections.filter((connection) => connection.id !== connectionIdToDelete)
    );
    setOpenDialog(false);
  };

  return (
    <div>
      <Box>
        <Box className="barra-ind" pr={10}>
          <Typography className="h1-outbound">INBOUND CONNECTIONS</Typography>
          <Box className="add-button">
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

        <InboundConnectionForm
          ref={inboundConnectionFormRef}
          handleClose={() => setOpen(false)}
          open={open}
          handleSaveDialog={handleSave}
        />

        <TableRow className="box-Table" direction={{ xs: "column", sm: "row" }}>
          <TableCell className="text-Table" pt={4} pb={6} pl={4} pr={4}>
            <h1 className="typography">Partner source IP (Public)</h1>
          </TableCell>

          <TableCell className="text-Table" pt={4} pb={6} pl={4} pr={4}>
            <h1 className="typography">Partner Source IP (Private)</h1>
          </TableCell>

          <TableCell className="text-Table" pt={4} pb={6} pl={4} pr={4}>
            <Typography variant="h7" component="h7" className="typography2">
              Optum Destination IP (Public)
            </Typography>
          </TableCell>

          <TableCell className="text-Table" pt={4} pb={6} pl={4} pr={4}>
            <Typography variant="h7" component="h7" className="typography2">
              Optum Destination IP (Private)
            </Typography>
          </TableCell>

          <TableCell className="text-Table" pt={4} pb={6} pl={4} pr={4}>
            <Typography variant="h7" component="h7" className="typography3">
              Protocol
            </Typography>
          </TableCell>

          <TableCell className="text-Table" pt={4} pb={6} pl={4} pr={4}>
            <Typography variant="h7" component="h7" className="typography3">
              Ports
            </Typography>
          </TableCell>

          <TableCell className="text-Table" pt={4} pb={6} pl={4} pr={4}>
            <Typography variant="h7" component="h7" className="typography3">
              Descriptions
            </Typography>
          </TableCell>

          <TableCell className="text-Table" pt={4} pb={6} pl={4} pr={4}>
            <Typography variant="h7" component="h7" className="typography3">
              Actions
            </Typography>
          </TableCell>
        </TableRow>

        <TableBody>
          {connections.map((connection) => (
            <TableRow className="table-row" key={connection.id}>
              <TableCell>{connection.optumDestinationIpPrivate}</TableCell>
              <TableCell>{connection.optumDestinationIpPublic}</TableCell>
              <TableCell>{connection.partnerSourceIpPublic}</TableCell>
              <TableCell>{connection.partnerSourceIpPrivate}</TableCell>
              <TableCell>{connection.protocol}</TableCell>
              <TableCell>{connection.ports}</TableCell>
              <TableCell>{connection.description}</TableCell>
              <TableCell className="actions-crud">
                <Fab
                  size="small"
                  p={4}
                  color="success"
                  aria-label="Edit"
                  onClick={() => handleEdit(connection.id)}
                >
                  <EditIcon />
                </Fab>

                <Fab
                  size="small"
                  sx={{ mx: 4 }}
                  color="error"
                  aria-label="Delete"
                  onClick={() => handleDelete(connection.id)}
                >
                  <ClearIcon />
                </Fab>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <Box connection={openOut} onClose={handleConnection}>
          {openOut && (
            <Table className="table-no">
              <Box className="box-no-connection" py={4} px={4}>
                <Typography
                  variant="h7"
                  component="h7"
                  className="NoConnection"
                >
                  No connections registered
                </Typography>
              </Box>
            </Table>
          )}
        </Box>

        <Table className="box-pagination" ml={-6} mb={60}>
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
          <DialogTitle className="dialog-remove" px={6} py={2} mb={-5}>
            Remove Connections
          </DialogTitle>
          <DialogContent className="dialog-remove-content" mb={-8}>
            <Typography className="cancel-connection">
              Are you sure to remove this connection?
            </Typography>
          </DialogContent>
          <DialogActions>
            <>
              <Button onClick={handleCloseOpenDialog}>Cancel</Button>
              <Button onClick={handleConfirmClick}>OK</Button>
            </>
          </DialogActions>
        </Dialog>
      </Box>
    </div>
  );
}

export default InboundConnections;
