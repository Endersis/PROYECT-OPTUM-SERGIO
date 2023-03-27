import { Alert, Box, Button, TextField, Typography } from "@mui/material";
import { Stack } from "@mui/system";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useEffect, useRef, useState } from "react";
import { Delete } from "@mui/icons-material";
import { lightGreen } from "@mui/material/colors";
import axios from "axios";
import env from "react-dotenv";
import CredentialsModal from "../CredentialsModal/CredentialsModal";

const styles = {
  outputContainer: {
    height: "100%",
    overflowY: "auto",
  },
  mainContainer: {
    height: "calc(100vh - 150px)",
  },
  lightButton: {
    bgcolor: "secondary.shades.4p",
    color: "black",
    width: "250px",
  },
};

const MESSAGES = {
  EMPTY: "There is no output available until you submit your form data.",
  SENDING: "The commands are still sending to devices ...",
  SUCCESS:
    "Your commands(s) have been sent to your device(s). Please check the result below.",
  ERROR: "Ups! There was an error while sending the commands.",
};

const validationSchema = Yup.object({
  devices: Yup.string().required("This field is required"),
  commands: Yup.string().required("This field is required"),
});

const SendCommands = () => {
  const fileReader = useRef(new FileReader());
  const inputFile = useRef(null);
  const [importMode, setImportMode] = useState(false);
  const [totalImportedDevices, setTotalImportedDevices] = useState(0);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(MESSAGES.EMPTY);
  const [operationComplete, setOperationComplete] = useState(false);
  const [operationStatus, setOperationStatus] = useState("success");
  const [output, setOutput] = useState("");
  const [showDialog, setShowDialog] = useState(false);

  const formik = useFormik({
    initialValues: {
      devices: "",
      commands: "",
    },
    validationSchema,
    onSubmit() {
      setShowDialog(true);
    },
  });

  const lookForVpnConfig = (credentials) => {
    const payload = {
      ...credentials,
      ...formik.values,
    };
    setLoading(true);
    setMessage(MESSAGES.SENDING);
    axios
      .post(`${env.SERVER_URL}/sendCommand`, payload)
      .then((response) => {
        if (response?.status) {
          setMessage(MESSAGES.SUCCESS);
          setOperationStatus("success");
          setOutput("Some testing output");
        }
      })
      .catch((error) => {
        console.error(error);
        setMessage(`${MESSAGES.ERROR} Error: ${error.message}`);
        setOperationStatus("error");
        setOutput("");
      })
      .finally(() => {
        setLoading(false);
        setOperationComplete(true);
        setShowDialog(false);
      });
  };

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file) {
      fileReader.current?.readAsText(file);
    }
  };

  const handleFileLoad = (event) => {
    const output = event.target.result;
    if (typeof output === "string") {
      formik.setFieldValue("devices", output);
    }
    setImportMode(true);
    setTotalImportedDevices(output.split("\n").length);
    formik.setFieldError("devices", "");
  };

  const removeImportedDevices = () => {
    setImportMode(false);
    setTotalImportedDevices(0);
    inputFile.current.value = null;
    formik.setFieldValue("devices", "");
  };

  useEffect(() => {
    fileReader.current.onload = handleFileLoad;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <form onSubmit={formik.handleSubmit}>
        <Stack style={styles.mainContainer} spacing={6} px={12} py={6}>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography variant="h5" fontWeight="bold" color="secondary">
              Send commands to multiple devices
            </Typography>
            <Box display="flex" gap={5}>
              <Button
                disabled={
                  !(
                    !loading &&
                    operationComplete &&
                    operationStatus === "success"
                  )
                }
                download="output.txt"
                href={`data:text/plain;charset=utf-8,${encodeURIComponent(
                  output
                )}`}
                component="a"
                variant="text"
                size="large"
                color="secondary"
              >
                Exports results as TXT
              </Button>
              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={loading}
                sx={{ borderRadius: 25 }}
                color="secondary"
              >
                Submit
              </Button>
            </Box>
          </Box>
          {!loading && !operationComplete && (
            <Alert severity="info">{message}</Alert>
          )}
          {loading && <Alert severity="warning">{message}</Alert>}
          {!loading && operationComplete && operationStatus === "success" && (
            <Alert sx={{ bgcolor: lightGreen["50"] }} color="success">
              {message}
            </Alert>
          )}
          {!loading && operationComplete && operationStatus === "error" && (
            <Alert severity={operationStatus}>{message}</Alert>
          )}
          <Stack direction="row" spacing={12}>
            <Stack direction="row" spacing={6} width="50%">
              <TextField
                id="devices"
                onChange={formik.handleChange}
                value={formik.values.devices}
                error={Boolean(formik.errors.devices)}
                disabled={importMode || loading}
                helperText={
                  formik.errors.devices ||
                  (totalImportedDevices > 0
                    ? `${totalImportedDevices} devices imported successfully!`
                    : "")
                }
                label="Device(s) *"
                variant="standard"
                fullWidth
              />
              <Button
                variant="contained"
                component="label"
                size="medium"
                disableElevation
                color="inherit"
                disabled={loading}
                sx={styles.lightButton}
              >
                {!importMode ? "Import from TXT" : "Update TXT"}
                <input
                  ref={inputFile}
                  hidden
                  accept="text/plain"
                  type="file"
                  onChange={handleFile}
                />
              </Button>
              {importMode && (
                <Button
                  sx={{ ...styles.lightButton, width: "initial" }}
                  color="inherit"
                  size="medium"
                  onClick={removeImportedDevices}
                  disableElevation
                  disabled={loading}
                  variant="contained"
                >
                  <Delete />
                </Button>
              )}
            </Stack>
            <Stack direction="row" width="50%">
              <TextField
                id="commands"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.commands}
                error={Boolean(formik.errors.commands)}
                helperText={formik.errors.commands}
                disabled={loading}
                label="Command(s) *"
                variant="standard"
                fullWidth
              />
            </Stack>
          </Stack>
          <Box style={styles.outputContainer}>
            <TextField
              id="filled-multiline-flexible"
              label="Output"
              multiline
              minRows={8}
              onChange={(e) => setOutput(e.target.value)}
              value={output}
              disabled={loading || !operationComplete}
              fullWidth
              variant="filled"
            />
          </Box>
        </Stack>
      </form>
      <CredentialsModal
        open={showDialog}
        onClose={() => setShowDialog(false)}
        onConfirm={lookForVpnConfig}
      />
    </>
  );
};

export default SendCommands;
