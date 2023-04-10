import "./IPSecForm.css";
import PickButton from "../ui/PickButton";
import {
  Button,
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
} from "@mui/material";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import { useEffect, useState } from "react";
import Typography from "@mui/material/Typography";
import { useFormContext } from "../../contexts/FormContext";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useFormikContext } from '../../contexts/FormikContext';
const validationSchema = Yup.object({
  encryptionIpSec: Yup.string().required("This field is required"),
  pfsIp: Yup.string().required("This field is required"),
  hashRFIpsSec: Yup.string().required("This field is required"),
  salifetimeIpSec: Yup.string().required("This field is required"),
  psk: Yup.string().required("This field is required"),
});

const IPSecForm = () => {
  const [bytes, setBytes] = useState("");
  const {
    psk,
    setPsk,
    setEncryptionIPSec,
    setPfsIPSec,
    setHashrfIPSec,
    setSalifetimeIPSec,
  } = useFormContext();
  const { setIpSecFormik } = useFormikContext();

  const PSK = (byte) => {
    var a = new Uint8Array(byte);
    window.crypto.getRandomValues(a);
    return btoa(String.fromCharCode.apply(null, a));
  };

  const formik = useFormik({
    initialValues: {
      encryptionIpSec: "AES-256",
      pfsIp: "DH Group 14",
      hashRFIpsSec: "SHA-256",
      salifetimeIpSec: "3600 sec",
      psk: "",
    },
    validationSchema,
    onSubmit() {},
  });



  useEffect(() => {
    setEncryptionIPSec(formik.values.encryptionIpSec);
    setPfsIPSec(formik.values.pfsIp);
    setHashrfIPSec(formik.values.hashRFIpsSec);
    setSalifetimeIPSec(formik.values.salifetimeIpSec);
    setPsk(formik.values.psk);
    setIpSecFormik(formik);
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formik.values]);

  useEffect(() => {
      if(psk !== "")
      {formik.setFieldValue("psk", psk);}
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [psk]);

  return (
    <form onSubmit={formik.handleSubmit}>
      <div className="ikeIp-div">
        <Box className="title" py={4}>
          <Typography variant="H6" className="upper">
            IPSec (Phase2) Settings
          </Typography>
          <Box className="box-hr" />
        </Box>
        <Box className="control-box">
          <FormControl variant="standard" sx={{ width: "240px" }}>
            <InputLabel id="encryption-label">Encryption *</InputLabel>
            <Select
              labelId="encryption-label"
              id="encryptionIpSec"
              onChange={(e) =>
                formik.setFieldValue("encryptionIpSec", e.target.value)
              }
              value={formik.values.encryptionIpSec}
              error={Boolean(formik.errors.encryptionIpSec)}
              variant="standard"
              label="Encryption"
            >
              <MenuItem value="AES-256">AES-256</MenuItem>
              <MenuItem value="AES-CBC-256">AES-CBC-256</MenuItem>
              <MenuItem value="AES-GCM-256">AES-GCM-256</MenuItem>
            </Select>
            <FormHelperText error>
              {formik.errors.encryptionIpSec}
            </FormHelperText>
          </FormControl>
          <FormControl variant="standard" sx={{ width: "240px" }}>
            <InputLabel id="pfsIp-label">PFS *</InputLabel>
            <Select
              id="pfsIp"
              value={formik.values.pfsIp}
              error={Boolean(formik.errors.pfsIp)}
              variant="standard"
              label="pfsIp"
              labelId="pfsIp-label"
              wid="240px"
              onChange={(e) => formik.setFieldValue("pfsIp", e.target.value)}
            >
              <MenuItem value="DH Group 14">DH Group 14</MenuItem>
              <MenuItem value="DH Group 24">DH Group 24</MenuItem>
              <MenuItem value="DH Group 20">DH Group 20</MenuItem>
              <MenuItem value="DH Group 21">DH Group 21</MenuItem>
              <MenuItem value="DH Group 19">DH Group 19</MenuItem>
              <MenuItem value="DH Group 5">DH Group 5</MenuItem>
              <MenuItem value="Disabled">Disabled</MenuItem>
            </Select>
            <FormHelperText error>{formik.errors.pfsIp}</FormHelperText>
          </FormControl>
        </Box>
        <Box className="control-box">
          <FormControl variant="standard" sx={{ width: "240px" }}>
            <InputLabel id="dhgroupIpSec-label">DH Group *</InputLabel>
            <Select
              labelId="dhgroupIpSec-label"
              id="hashRFIpsSec"
              wid="240px"
              onChange={(e) =>
                formik.setFieldValue("hashRFIpsSec", e.target.value)
              }
              value={formik.values.hashRFIpsSec}
              error={Boolean(formik.errors.hashRFIpsSec)}
              variant="standard"
              label="hashRFIpsSec"
            >
              <MenuItem value="SHA-256">SHA-256</MenuItem>
              <MenuItem value="SHA-512">SHA-512</MenuItem>
              <MenuItem value="SHA-384">SHA-384</MenuItem>
              <MenuItem value="SHA-1">SHA-1</MenuItem>
            </Select>
            <FormHelperText error>{formik.errors.hashRFIpsSec}</FormHelperText>
          </FormControl>
          <FormControl variant="standard" sx={{ width: "240px" }}>
            <InputLabel id="salifetimeIpSec-label">SA lifetime *</InputLabel>
            <Select
              labelId="salifetimeIpSec-label"
              id="salifetimeIpSec"
              wid="240px"
              onChange={(e) =>
                formik.setFieldValue("salifetimeIpSec", e.target.value)}
              value={formik.values.salifetimeIpSec}
              error={Boolean(formik.errors.salifetimeIpSec)}
              variant="standard"
              label="salifetimeIpSec"
            >
              <MenuItem value="3600 sec">3600 sec</MenuItem>
              <MenuItem value="86400 sec">86400 sec</MenuItem>
              <MenuItem value="28800 sec">28800 sec</MenuItem>
            </Select>
            <FormHelperText error>
              {formik.errors.salifetimeIpSec}
            </FormHelperText>
          </FormControl>
        </Box>
        <Box className="psk-box">
          <TextField
            id="psk"
            helperText={formik.errors.psk}
            error={Boolean(formik.errors.psk)}
            label="PSK"
            variant="standard"
            type="search"
            value={formik.values.psk}
            onChange={formik.handleChange}
            sx={{ width: "376px" }}
          />

          <Button
            onClick={() => {
              if(bytes !== ""){
                setPsk(PSK(bytes));
              }
            }}
            className="bot"
            variant="contained"
            color="inherit"
            disableElevation

          >
            Generate
          </Button>
        </Box>
        <Box className="bytes-box">
          <Typography variant="Body1" className="typo-sub1">
            PSK Length
          </Typography>
          <PickButton wid="328px" onChange={(value) => setBytes(value)} />
        </Box>
      </div>
    </form>
  );
};

export default IPSecForm;
