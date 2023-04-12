import React, { useEffect, useState } from "react";
import { TextControl } from "./Formulario";
import DateControl from "./Date";
import "./formulario.css";
import { useFormContext } from "../contexts/FormContext";
import PushConfig from "./ActionButtons/PushConfig/PushConfig";
import FirewallRules from "./ActionButtons/FWrules/FWrules";
import * as Yup from "yup";
import { useFormik } from "formik";
import {
  Alert,
  Box,
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  styled
} from "@mui/material";
import { useFormikContext } from "../contexts/FormikContext";
import Tooltip, { tooltipClasses } from '@mui/material/Tooltip';
import Zoom from '@mui/material/Zoom';


const CustomWidthTooltip = styled(({ className, ...props }) => (
  <Tooltip {...props} classes={{ popper: className }} TransitionComponent={Zoom}/>
))({
  [`& .${tooltipClasses.tooltip}`]: {
    maxWidth: 250,
  },
});


const validationSchema = Yup.object({
  ritmNumber: Yup.string().required("This field is required"),
  thirdParty: Yup.string().required("This field is required"),
  dataCenter: Yup.string().required("This field is required"),
  vpnType: Yup.string().required("This field is required"),
  scopeOfService: Yup.string().required("This field is required"),
  ikeVersion: Yup.string().required("This field is required"),
  RNHtype: Yup.string(),
  BPN: Yup.string(),
  tunnelInterface: Yup.string(),
  VTIaddress: Yup.string(),
});

const GeneralInformation = () => {
  const {
    scopeOfService,
    setScopeOfService,
    setRitm,
    setOptumPrimary,
    thirdParty,
    setThirdParty,
    dataCenter,
    setDataCenter,
    setEccEnginner,
    setVpnType,
    vpnType,
    setIkeVersion,
    setBPN,
    setFirewall,
    setSUID,
    setRNHtype,
    setOptumVPN,
    setTunnelInterface,
    setVTIaddress,
    RNHtype,
  } = useFormContext();

  const { setGeneralInfoFormik, errorsFlag, setErrorsFlag } =
    useFormikContext();

  useEffect(() => {
    if (dataCenter === "CTC") {
      setFirewall("Pan-mn011-ecc");
      setOptumPrimary("168.183.70.9");
      setOptumVPN("");
    } else if (dataCenter === "ELR") {
      setFirewall("Pan-mn053-ecc");
      setOptumPrimary("149.111.133.9");
    } else if (dataCenter === "PLY") {
      setFirewall("Pan-mn013-ecc");
      setOptumPrimary("168.183.136.9");
    } else if (dataCenter === "CA777" && RNHtype === "Standard Solution") {
      setOptumPrimary("161.249.176.108");
    } else if (dataCenter === "GA777" && RNHtype === "Standard Solution") {
      setOptumPrimary("161.249.144.108");
    } else if (dataCenter === "NJ777" && RNHtype === "Standard Solution") {
      setOptumPrimary("161.249.80.108");
    } else if (dataCenter === "TX777" && RNHtype === "Standard Solution") {
      setOptumPrimary("161.249.72.108");
    } else if (dataCenter === "CA777" && RNHtype === "Shared Solution") {
      setOptumPrimary("161.249.176.137");
    } else if (dataCenter === "GA777" && RNHtype === "Shared Solution") {
      setOptumPrimary("161.249.146.137");
    } else if (dataCenter === "NJ777" && RNHtype === "Shared Solution") {
      setOptumPrimary("161.249.80.146");
    } else if (dataCenter === "TX777" && RNHtype === "Shared Solution") {
      setOptumPrimary("161.249.72.137");
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataCenter, vpnType, RNHtype]);

  useEffect(() => {
    setSUID(thirdParty.trim().replace(/ /g, "_").toLowerCase());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [thirdParty]);

  const formik = useFormik({
    initialValues: {
      ritmNumber: "",
      thirdParty: "",
      dataCenter: "",
      vpnType: "",
      scopeOfService: "ECC",
      ikeVersion: "",
      RNHtype: "",
      BPN: "",
      tunnelInterface: "",
      VTIaddress: "",
    },
    validationSchema,
    onSubmit() {},
  });

  useEffect(() => {
    setRitm(formik.values.ritmNumber);
    setThirdParty(formik.values.thirdParty);
    setDataCenter(formik.values.dataCenter);
    setVpnType(formik.values.vpnType);
    setScopeOfService(formik.values.scopeOfService);
    setIkeVersion(formik.values.ikeVersion);
    setRNHtype(formik.values.RNHtype);
    setBPN(formik.values.BPN);
    setVTIaddress(formik.values.VTIaddress);
    setTunnelInterface(formik.values.tunnelInterface);
    setGeneralInfoFormik(formik);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formik.values]);

  const data = {
    RNH: ["CA777", "GA777", "NJ777", "TX777"],
    ECC: ["ELR", "CTC", "ELY"],
  };

  const [changeDataCenter, setChangeDataCenter] = useState(data["ECC"]);

  const handleScopeOfServiceChange = (event) => {
    formik.setFieldValue("dataCenter", "");
    setChangeDataCenter(data[event.target.value]);
    formik.setFieldValue("scopeOfService", event.target.value);
  };

  useEffect(() => {
    if (scopeOfService === "ECC") {
      setOptumVPN("Cisco ASR 1001-R Router");
      setBPN("");
    } else if (scopeOfService === "RNH") {
      setOptumVPN("Cisco ASR 1002-X Router");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scopeOfService, dataCenter, vpnType]);

  return (
    <form onSubmit={formik.handleSubmit}>
      {errorsFlag && (
        <Alert onClose={() => setErrorsFlag(false)} severity="error">
          Please complete all the required fields with valid values
        </Alert>
      )}
      <Box className="form-container" sx={{ py: 12, px: 6 }}>
        <Box className="box-Information" sx={{ px: 6 }}>
          <h1 className="general-Information">General Information</h1>
          <Box className="buttons-box">
            <FirewallRules />
            <PushConfig />
          </Box>
        </Box>
        <Box className="box" sx={{ px: 6 }}>
          <div className="columns">
            <TextField
              id="ritmNumber"
              onChange={formik.handleChange}
              value={formik.values.ritmNumber}
              error={Boolean(formik.errors.ritmNumber)}
              helperText={formik.errors.ritmNumber}
              label="RITM Number *"
              variant="standard"
              sx={{ width: "246px" }}
            />
            <DateControl name="DateControl" id="DateControl" />
            <TextField
              id="thirdParty"
              onChange={formik.handleChange}
              value={formik.values.thirdParty}
              error={Boolean(formik.errors.thirdParty)}
              helperText={formik.errors.thirdParty}
              label="Third Party *"
              variant="standard"
              sx={{ width: "246px" }}
            />
            <FormControl variant="standard" sx={{ width: "246px" }}>
              <InputLabel
                error={Boolean(formik.errors.scopeOfService)}
                id="scope-service-label"
              >
                Scope Of Service *
              </InputLabel>
              <Select
                labelId="scope-service-label"
                id="scopeOfService"
                defaultValue={"ECC"}
                onChange={handleScopeOfServiceChange}
                value={formik.values.scopeOfService}
                error={Boolean(formik.errors.scopeOfService)}
                variant="standard"
                label="Scope Of Service"
              >
                <MenuItem value="ECC">ECC</MenuItem>
                <MenuItem value="RNH">RNH</MenuItem>
              </Select>
              <FormHelperText error>
                {formik.errors.scopeOfService}
              </FormHelperText>
            </FormControl>
          </div>
          <div className="columns">
            <TextControl
              wid="auto"
              name="ECC Engineer"
              id="ECC_Engineer"
              onChange={(value) => setEccEnginner(value)}
            />
            <FormControl variant="standard" sx={{ width: "246px" }}>
              <InputLabel
                error={Boolean(formik.errors.vpnType)}
                id="vpn-type-label"
              >
                VPN Type *
              </InputLabel>
              <Select
                labelId="vpn-type-label"
                id="vpnType"
                onChange={(e) =>
                  formik.setFieldValue("vpnType", e.target.value)
                }
                value={formik.values.vpnType}
                error={Boolean(formik.errors.vpnType)}
                variant="standard"
                label="VPN Type"
              >
                <MenuItem value="Routed-Based">Routed-Based</MenuItem>
                <MenuItem value="Policy-Based">Policy-Based</MenuItem>
              </Select>
              <FormHelperText error>{formik.errors.vpnType}</FormHelperText>
            </FormControl>
            <FormControl variant="standard" sx={{ width: "246px" }}>
              <InputLabel
                error={Boolean(formik.errors.dataCenter)}
                id="data-center-label"
              >
                Data Center *
              </InputLabel>
              <Select
                labelId="data-center-label"
                id="dataCenter"
                onChange={(e) =>
                  formik.setFieldValue("dataCenter", e.target.value)
                }
                value={formik.values.dataCenter}
                error={Boolean(formik.errors.dataCenter)}
                variant="standard"
                label="Data Center"
              >
                {changeDataCenter.map((data, index) => (
                  <MenuItem key={index} value={data}>
                    {data}
                  </MenuItem>
                ))}
              </Select>
              <FormHelperText error>{formik.errors.dataCenter}</FormHelperText>
            </FormControl>
            <FormControl variant="standard" sx={{ width: "246px" }}>
              <InputLabel
                error={Boolean(formik.errors.ikeVersion)}
                id="ike-version-label"
              >
                IKE Version *
              </InputLabel>
              <Select
                labelId="ike-version-label"
                id="ikeVersion"
                onChange={(e) =>
                  formik.setFieldValue("ikeVersion", e.target.value)
                }
                value={formik.values.ikeVersion}
                error={Boolean(formik.errors.ikeVersion)}
                variant="standard"
                label="IKE Version"
              >
                <MenuItem value="IKEv1">IKEv1</MenuItem>
                <MenuItem value="IKEv2">IKEv2</MenuItem>
              </Select>
              <FormHelperText error>{formik.errors.ikeVersion}</FormHelperText>
            </FormControl>
          </div>

          <Stack spacing={1} sx={{ width: "100%" }}>
            {(scopeOfService === "RNH"|| vpnType === "Routed-Based") && (
              <Box className="dropRNH">
                <FormControl variant="standard" sx={{ width: "246px" }} disabled={scopeOfService==="ECC"?true:false}>
                  <InputLabel
                    error={Boolean(formik.errors.BPN)}
                    id="BPN-type-label"
                  >
                    Business Partner Name
                  </InputLabel>
                  <Select
                    labelId="BPN-type-label"
                    id="Business Partner Name"
                    onChange={(e) =>
                      formik.setFieldValue("BPN", e.target.value)
                    }
                    value={formik.values.BPN}
                    error={Boolean(formik.errors.BPN)}
                    variant="standard"
                    label="Business Partner Name"
                  >
                    <MenuItem value="SCA">SCA</MenuItem>
                    <MenuItem value="Genoa">Genoa</MenuItem>
                    <MenuItem value="LDMG">LDMG</MenuItem>
                  </Select>
                  <FormHelperText error>{formik.errors.BPN}</FormHelperText>
                </FormControl>

                <FormControl variant="standard" sx={{ width: "246px" }} disabled={scopeOfService==="ECC"?true:false}>
                  <InputLabel
                    error={Boolean(formik.errors.RNHtype)}
                    id="rnh-type-label"
                  >
                    RNH Type
                  </InputLabel>
                  <Select
                    labelId="rnh-type-label"
                    id="RNHtype"
                    onChange={(e) =>
                      formik.setFieldValue("RNHtype", e.target.value)
                    }
                    value={formik.values.RNHtype}
                    error={Boolean(formik.errors.RNHtype)}
                    variant="standard"
                    label="RNH Type"
                  >
                    <MenuItem value="Standard Solution">
                      Standard Solution
                    </MenuItem>
                    <MenuItem value="Shared Solution">Shared Solution</MenuItem>
                  </Select>
                  <FormHelperText error>{formik.errors.RNHtype}</FormHelperText>
                </FormControl>
                <TextField
                  disabled={vpnType === "Policy-Based"?true:false}
                  id="tunnelInterface"
                  type="number"
                  inputProps={{ inputMode: "numeric", pattern: "[0-9]*" }}
                  onChange={formik.handleChange}
                  value={formik.values.tunnelInterface}
                  error={Boolean(formik.errors.tunnelInterface)}
                  helperText={formik.errors.tunnelInterface}
                  label="Tunnel Interface"
                  variant="standard"
                  sx={{ width: "246px" }}
                />
                
                <CustomWidthTooltip title="This is the tunnel interface IP. It will be mask /30 (255.255.255.252)">
                  <TextField
                    disabled={vpnType === "Policy-Based"?true:false}
                    id="VTIaddress"
                    onChange={formik.handleChange}
                    value={formik.values.VTIaddress}
                    error={Boolean(formik.errors.VTIaddress)}
                    helperText={formik.errors.VTIaddress}
                    label="VTI Address"
                    variant="standard"
                    sx={{ width: "246px" }}
                  />
                </CustomWidthTooltip>
              </Box>
            )}
          </Stack>
        </Box>
      </Box>
    </form>
  );
};

export default GeneralInformation;
