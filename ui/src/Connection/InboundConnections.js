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
  TableHead,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import ClearIcon from "@mui/icons-material/Clear";
import EditIcon from "@mui/icons-material/Edit";
import "./connections.css";
import InboundConnectionForm from "./InboundConnectionForm ";
import { useFormContext } from "../contexts/FormContext";

function InboundConnections() {
  const { connections, setConnections } = useFormContext();

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [connectionIdToDelete, setConnectionIdToDelete] = useState(null);
  const inboundConnectionFormRef = useRef();

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value));
    setPage(0);
  };
  //hooks of table pagination

  const [openDialog, setOpenDialog] = useState(false);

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

  const HandleAdd = () => {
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
    <>
      <Box pt={2}>
        <Box className="barra-ind">
          <Typography className="h1-outbound">INBOUND CONNECTIONS</Typography>
          <Box className="add-button">
            <Fab
              onClick={HandleAdd}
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
        <Table>
          <TableHead>
          <TableRow
            className="box-table"
            direction={{ xs: "column", sm: "row" }}
          >
            <TableCell className="text-table" pt={4} pb={6} pl={4} pr={4}>
              <Typography variant="subtitle2" className="typography">
                Partner Source IP (Private)
              </Typography>
            </TableCell>

            <TableCell className="text-table" pt={4} pb={6} pl={4} pr={4}>
              <Typography variant="subtitle2" className="typography">
                Partner Source IP (Public)
              </Typography>
            </TableCell>

            <TableCell className="text-table" pt={4} pb={6} pl={4} pr={4}>
              <Typography variant="subtitle2" className="typography2">
                Optum Destination IP (Public)
              </Typography>
            </TableCell>

            <TableCell className="text-table" pt={4} pb={6} pl={4} pr={4}>
              <Typography variant="subtitle2" className="typography2">
                Optum Destination IP (Private)
              </Typography>
            </TableCell>

            <TableCell className="text-table" pt={4} pb={6} pl={4} pr={4}>
              <Typography variant="subtitle2" className="typography3">
                Protocol
              </Typography>
            </TableCell>

            <TableCell className="text-table" pt={4} pb={6} pl={4} pr={4}>
              <Typography variant="subtitle2" className="typography3">
                Ports
              </Typography>
            </TableCell>

            <TableCell className="text-table" pt={4} pb={6} pl={4} pr={4}>
              <Typography variant="subtitle2" className="typography3">
                Description
              </Typography>
            </TableCell>

            <TableCell
              className="text-table-actions"
              pt={4}
              pb={6}
              pl={4}
              pr={4}
            >
              <Typography variant="subtitle2" className="typography3">
                Actions
              </Typography>
            </TableCell>
          </TableRow>
          </TableHead>
          <TableBody>
            {connections
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((connection) => (
                  <TableRow key={connection.id}>
                    <TableCell>
                      {connection.PartnerSourceIpPrivate || "N/A"}
                    </TableCell>
                    <TableCell>
                      {connection.PartnerSourceIpPublic || "N/A"}
                    </TableCell>
                    <TableCell>
                      {connection.OptumDestinationIpPublic || "N/A"}
                    </TableCell>
                    <TableCell>
                      {connection.OptumDestinationIpPrivate || "N/A"}
                    </TableCell>
                    <TableCell>{connection.Protocol || "N/A"}</TableCell>
                    <TableCell>{connection.Ports || "N/A"}</TableCell>
                    <TableCell>{connection.Description || "N/A"}</TableCell>
                    <TableCell className="actions-crud" p={4}>
                      <Box component="span" className="action-box">
                        <Fab
                          size="small"
                          color="success"
                          aria-label="Edit"
                          onClick={() => handleEdit(connection.id)}
                        >
                          <EditIcon />
                        </Fab>

                        <Fab
                          mx={4}
                          size="small"
                          color="error"
                          aria-label="Delete"
                          onClick={() => handleDelete(connection.id)}
                        >
                          <ClearIcon />
                        </Fab>
                      </Box>
                    </TableCell>
                  </TableRow>
              ))}
          </TableBody>
        </Table>

        <Box onClose={handleConnection}>
          {openOut && (
            <Table className="table-no">
              <Box
                component="tbody"
                className="box-no-connection"
                py={4}
                px={4}
              ><tr>
                <td>
                  <h1 className="no-connection">No connections registered</h1>
                </td>
              </tr>
              </Box>
            </Table>
          )}
        </Box>

        <Box>
          <TablePagination
            rowsPerPageOptions={[3, 5, 10]}
            count={connections.length}
            component="div"
            page={page}
            onPageChange={handleChangePage}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Box>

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
    </>
  );
}

export default InboundConnections;
