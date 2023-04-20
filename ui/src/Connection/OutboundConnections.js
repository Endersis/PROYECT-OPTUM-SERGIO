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
import OutboundConnectionForm from "./OutboundConnectionForm";
import { useFormContext } from "../contexts/FormContext";
import { BPN_VALUES } from "../constants/generalInfo";

function OutboundConnections() {
  const { outconnections, setOutconnections, BPN } = useFormContext();

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [connectionIdToDelete, setConnectionIdToDelete] = useState(null);
  const OutboundConnectionFormRef = useRef();
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value));
    setPage(0);
  };
  //hooks del table pagination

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
      const index = outconnections.findIndex(
        (connection) => connection.id === connectionData.id
      );
      const newData = [...outconnections];
      newData[index] = connectionData;
      setOutconnections(newData);
    } else {
      setOutconnections([
        ...outconnections,
        { ...connectionData, id: Date.now() },
      ]);
    }
    setOpen(false);
  };

  const handleAdd = () => {
    const ipAdress = BPN ? BPN_VALUES[BPN][0] : "";
    OutboundConnectionFormRef.current.resetData({
      OptumSourceIpPublic: ipAdress,
    });
    setOpen(true);
    setOpenOut(false);
  };

  const handleEdit = (id) => {
    const index = outconnections.findIndex(
      (connection) => connection.id === id
    );
    OutboundConnectionFormRef.current.loadData(outconnections[index]);
    setOpen(true);
  };

  const handleDelete = (id) => {
    setConnectionIdToDelete(id);
    setOpenDialog(true);
  };
  const handleConfirmClick = () => {
    setOutconnections(
      outconnections.filter(
        (connection) => connection.id !== connectionIdToDelete
      )
    );
    setOpenDialog(false);
  };

  return (
    <>
      <Box>
        <Box className="barra-ind">
          <Typography className="h1-outbound">OUTBOUND CONNECTIONS</Typography>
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

        <OutboundConnectionForm
          ref={OutboundConnectionFormRef}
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
                  Optum Source IP (Private)
                </Typography>
              </TableCell>

              <TableCell className="text-table" pt={4} pb={6} pl={4} pr={4}>
                <Typography variant="subtitle2" className="typography">
                  Optum Source IP (Public)
                </Typography>
              </TableCell>

              <TableCell className="text-table" pt={4} pb={6} pl={4} pr={4}>
                <Typography variant="subtitle2" className="typography2">
                  Partner Destination IP (Public)
                </Typography>
              </TableCell>

              <TableCell className="text-table" pt={4} pb={6} pl={4} pr={4}>
                <Typography variant="subtitle2" className="typography2">
                  Partner Destination IP (Private)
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
                  Descriptions
                </Typography>
              </TableCell>

              <TableCell
                className="Text-Table-actions"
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
            {outconnections
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((connection) => (
                <TableRow key={connection.id}>
                  <TableCell>
                    {connection.OptumSourceIpPrivate || "N/A"}
                  </TableCell>
                  <TableCell>
                    {connection.OptumSourceIpPublic || "N/A"}
                  </TableCell>
                  <TableCell>
                    {connection.PartnerDestinationIpPublic || "N/A"}
                  </TableCell>
                  <TableCell>
                    {connection.PartnerDestinationIpPrivate || "N/A"}
                  </TableCell>
                  <TableCell>{connection.Protocol || "N/A"}</TableCell>
                  <TableCell>{connection.Ports || "N/A"}</TableCell>
                  <TableCell>{connection.Description || "N/A"}</TableCell>
                  <TableCell className="actions-crud">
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
                className="box-no-connection"
                component="tbody"
                py={4}
                px={4}
              >
                <tr>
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
            component="div"
            count={outconnections.length}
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

export default OutboundConnections;
