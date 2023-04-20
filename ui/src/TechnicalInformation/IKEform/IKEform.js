import "./IKEform.css";
import Typography from "@mui/material/Typography";
import { useFormContext } from "../../contexts/FormContext";
import * as Yup from "yup";
import { useFormik } from "formik";
import {
  Box,
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
} from "@mui/material";
import { useEffect } from "react";
import { useFormikContext } from '../../contexts/FormikContext';

const validationSchema = Yup.object({
  encryptionIKE: Yup.string().required("This field is required"),
  dhgroupIKE: Yup.string().required("This field is required"),
  hashrfIKE: Yup.string().required("This field is required"),
  salifetimeIKE: Yup.string().required("This field is required"),
  psk: Yup.string(),
});


const IKEform = () => {
  const { setEncryptionIKE, setDhgroupIKE, setHashrfIKE, setSalifetimeIKE } =
    useFormContext();
  const { setIkeFormik } = useFormikContext();

  const formik = useFormik({
    initialValues: {
      encryptionIKE: "AES-256",
      dhgroupIKE: "DH Group 14",
      hashrfIKE: "SHA-256",
      salifetimeIKE: "3600 sec",
      psk: "PSK",
    },
    validationSchema,
    onSubmit() {},
  });

  useEffect(() => {
    setEncryptionIKE(formik.values.encryptionIKE);
    setDhgroupIKE(formik.values.dhgroupIKE);
    setHashrfIKE(formik.values.hashrfIKE);
    setSalifetimeIKE(formik.values.salifetimeIKE);
    setIkeFormik(formik);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formik.values]);

  return (
    <form onSubmit={formik.handleSubmit}>
      <div className="ikeIp-div">
        <Box className="title" py={4}>
          <Typography variant="H6" className="upper">
            IKE (ISAKMP phase 1)
          </Typography>
          <Box className="box-hr" />
        </Box>
        <Box className="control-box">
          <FormControl variant="standard" sx={{ width: "240px" }}>
            <InputLabel id="encryption-label">Encryption *</InputLabel>
            <Select
              labelId="encryption-label"
              id="encryptionIKE"
              onChange={(e) =>
                formik.setFieldValue("encryptionIKE", e.target.value)
              }
              value={formik.values.encryptionIKE}
              error={Boolean(formik.errors.encryptionIKE)}
              variant="standard"
              label="Encryption"
            >
              <MenuItem value="AES-256">AES-256</MenuItem>
              <MenuItem value="AES-CBC-256">AES-CBC-256</MenuItem>
              <MenuItem value="AES-GCM-256">AES-GCM-256</MenuItem>
            </Select>
            <FormHelperText error>{formik.errors.encryptionIKE}</FormHelperText>
          </FormControl>
          <FormControl variant="standard" sx={{ width: "240px" }}>
            <InputLabel id="dhgroupIKE-label">DH Group *</InputLabel>
            <Select
              labelId="dhgroupIKE-label"
              id="dhgroupIKE"
              onChange={(e) =>
                formik.setFieldValue("dhgroupIKE", e.target.value)
              }
              value={formik.values.dhgroupIKE}
              error={Boolean(formik.errors.dhgroupIKE)}
              variant="standard"
              label="dhgroupIKE"
            >
              <MenuItem value="DH Group 14">DH Group 14</MenuItem>
              <MenuItem value="DH Group 24">DH Group 24</MenuItem>
              <MenuItem value="DH Group 20">DH Group 20</MenuItem>
              <MenuItem value="DH Group 21">DH Group 21</MenuItem>
              <MenuItem value="DH Group 19">DH Group 19</MenuItem>
              <MenuItem value="DH Group 5">DH Group 5</MenuItem>
            </Select>
            <FormHelperText error>{formik.errors.dhgroupIKE}</FormHelperText>
          </FormControl>
        </Box>
        <Box className="control-box">
          <FormControl variant="standard" sx={{ width: "240px" }}>
            <InputLabel id="hashrfIKE-label">Hash/RF *</InputLabel>
            <Select
              labelId="hashrfIKE-label"
              id="hashrfIKE"
              onChange={(e) =>
                formik.setFieldValue("hashrfIKE", e.target.value)
              }
              value={formik.values.hashrfIKE}
              error={Boolean(formik.errors.hashrfIKE)}
              variant="standard"
              label="hashrfIKE"
            >
              <MenuItem value="SHA-256">SHA-256</MenuItem>
              <MenuItem value="SHA-512">SHA-512</MenuItem>
              <MenuItem value="SHA-384">SHA-384</MenuItem>
              <MenuItem value="SHA-1">SHA-1</MenuItem>
            </Select>
            <FormHelperText error>{formik.errors.hashrfIKE}</FormHelperText>
          </FormControl>
          <FormControl variant="standard" sx={{ width: "240px" }}>
            <InputLabel id="salifetimeIKE-label">SA lifetime *</InputLabel>
            <Select
              labelId="salifetimeIKE-label"
              id="salifetimeIKE"
              onChange={(e) =>
                formik.setFieldValue("salifetimeIKE", e.target.value)
              }
              value={formik.values.salifetimeIKE}
              error={Boolean(formik.errors.salifetimeIKE)}
              variant="standard"
              label="salifetimeIKE"
            >
              <MenuItem value="3600 sec">3600 sec</MenuItem>
              <MenuItem value="86400 sec">86400 sec</MenuItem>
              <MenuItem value="28800 sec">28800 sec</MenuItem>
            </Select>
            <FormHelperText error>{formik.errors.salifetimeIKE}</FormHelperText>
          </FormControl>
        </Box>
        <FormControl variant="standard" fullWidth>
            <InputLabel id="psk-label">PSK</InputLabel>
            <Select
              labelId="psk-label"
              id="psk"
              onChange={(e) =>
                formik.setFieldValue("psk", e.target.value)
              }
              value={formik.values.psk}
              error={Boolean(formik.errors.psk)}
              variant="standard"
              label="psk"
            >
              <MenuItem value="PSK">PSK</MenuItem>
            </Select>
            <FormHelperText error>{formik.errors.psk}</FormHelperText>
          </FormControl>
      </div>
    </form>
  );
};

export default IKEform;
