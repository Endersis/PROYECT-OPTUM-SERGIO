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
import OutboundConnectionForm from "./OutboundConnectionForm";
import { useFormContext } from "../contexts/FormContext";

function OutboundConnections() {
  const { outconnections, setOutconnections } = useFormContext();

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
    OutboundConnectionFormRef.current.resetData();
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
        <Box className="Barra-Ind">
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

        <OutboundConnectionForm
          ref={OutboundConnectionFormRef}
          handleClose={() => setOpen(false)}
          open={open}
          handleSaveDialog={handleSave}
        />

        <TableRow className="Box-Table" direction={{ xs: "column", sm: "row" }}>
          <TableCell className="Text-Table" pt={4} pb={6} pl={4} pr={4}>
            <h1 className="Typography">Optum source IP (Public)</h1>
          </TableCell>

          <TableCell className="Text-Table" pt={4} pb={6} pl={4} pr={4}>
            <h1 className="Typography">Optum Source IP (Private)</h1>
          </TableCell>

          <TableCell className="Text-Table" pt={4} pb={6} pl={4} pr={4}>
            <Typography variant="h7" component="h7" className="Typography2">
              Partner Destination IP (Public)
            </Typography>
          </TableCell>

          <TableCell className="Text-Table" pt={4} pb={6} pl={4} pr={4}>
            <Typography variant="h7" component="h7" className="Typography2">
              Partner Destination IP (Private)
            </Typography>
          </TableCell>

          <TableCell className="Text-Table" pt={4} pb={6} pl={4} pr={4}>
            <Typography variant="h7" component="h7" className="Typography3">
              Protocol
            </Typography>
          </TableCell>

          <TableCell className="Text-Table" pt={4} pb={6} pl={4} pr={4}>
            <Typography variant="h7" component="h7" className="Typography3">
              Ports
            </Typography>
          </TableCell>

          <TableCell className="Text-Table" pt={4} pb={6} pl={4} pr={4}>
            <Typography variant="h7" component="h7" className="Typography3">
              Descriptions
            </Typography>
          </TableCell>

          <TableCell className="Text-Table-actions" pt={4} pb={6} pl={4} pr={4}>
            <Typography variant="h7" component="h7" className="Typography3">
              Actions
            </Typography>
          </TableCell>
        </TableRow>

        <TableBody>
          {outconnections
            .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
            .map((connection) => (
              <TableRow key={connection.id}>
                <TableCell>{connection.OptumSourceIpPublic || "N/A"}</TableCell>
                <TableCell>
                  {connection.OptumSourceIpPrivate || "N/A"}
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
                <TableCell className="Actions-Crud">
                  <div className="action-box">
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
                  </div>
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
        <Box  onClose={handleConnection}>
          {openOut && (
            <Table className="TableNo">
              <Box className="BoxNo-Connection" py={4} px={4}>
                <Typography
                  variant="h7"
                  component="h7"
                  className="NoConnection"
                >
                  No outconnections registered
                </Typography>
              </Box>
            </Table>
          )}
        </Box>

        <Table>
          <TablePagination
            rowsPerPageOptions={[3, 5, 8]}
            component="div"
            count={outconnections.length}
            page={page}
            onPageChange={handleChangePage}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Table>

        <Dialog open={openDialog} onClose={handleCloseOpenDialog}>
          <DialogTitle className="Dialog-Remove" px={6} py={2} mb={-5}>
            Remove Connections
          </DialogTitle>
          <DialogContent className="Dialog-Remove-Content" mb={-8}>
            <Typography className="Cancel-Connection">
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
