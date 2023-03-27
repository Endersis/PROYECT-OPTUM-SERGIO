import PickTrue from "../ui/PickTrue";
import "./VpnInformation.css";
import { useFormik } from "formik";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import IpLabel from "../ui/IpLabel";
import { useFormContext } from "../../contexts/FormContext";
import * as Yup from "yup";
import { useEffect } from "react";
import { Button, FormControl } from "@mui/material";


const validationSchema = Yup.object({
  VPNApplianceOptum: Yup.string().required("This field is required"),
  PrimaryPeerAddressOptum: Yup.string().matches(
    /^\b(?:(?:2(?:[0-4][0-9]|5[0-5])|[0-1]?[0-9]?[0-9])\.){3}(?:2([0-4][0-9]|5[0-5])|[0-1]?[0-9]?[0-9])\b$/gi,
    "The format is invalid. Please use the following format: 255.255.255.255",),
    costumerVpn: Yup.string().required("This field is required"),
    PrimaryPeerAddressCostumer: Yup.string().matches(
      /^\b(?:(?:2(?:[0-4][0-9]|5[0-5])|[0-1]?[0-9]?[0-9])\.){3}(?:2([0-4][0-9]|5[0-5])|[0-1]?[0-9]?[0-9])\b$/gi,
      "The format is invalid. Please use the following format: 255.255.255.255",)
});

const VpnInformation = () => {
<<<<<<< HEAD
  const { setOptumVPN } = useFormContext();
  const { optumPrimary, setOptumPrimary } = useFormContext();
  const { setOptumSecondary } = useFormContext();
  const { setCostumerVPN } = useFormContext();
  const { setCostumerPrimary } = useFormContext();
  const { setCostumerSecondary } = useFormContext();
  const { setDrconnection } = useFormContext();
  const { setBehindNAT } = useFormContext();
=======
  const { setOptumVPN,
          optumPrimary,setOptumPrimary,
          setOptumSecondary,
          setCostumerVPN,
          setCostumerPrimary,
          setCostumerSecondary,
          setDrconnection,
          setBehindNAT } = useFormContext();
  
>>>>>>> 4ea9f353af3643d8ed1c37e8354375b7bbc80da0

  const formik = useFormik({
    initialValues: {
      VPNApplianceOptum: "Cisco ASR 1001-R Router",
      PrimaryPeerAddressOptum: "",
      costumerVpn:"",
      PrimaryPeerAddressCostumer:""
    },
    validationSchema,
    onSubmit() {},
  });

  useEffect(() => {
    setOptumVPN(formik.values.VPNApplianceOptum);
    setOptumPrimary(formik.values.PrimaryPeerAddressOptum);
    setCostumerVPN(formik.values.costumerVpn);
    setCostumerPrimary(formik.values.PrimaryPeerAddressCostumer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formik.values]);
  
  useEffect(() => {
    if(formik.values.PrimaryPeerAddressOptum !== "")
    {formik.setFieldValue("PrimaryPeerAddressOptum", optumPrimary);}
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [optumPrimary]);
  return (
    <FormControl onSubmit={formik.handleSubmit}>
      <Box className="vpn-container">
        <Box className="title" py={4}>
          <Typography variant="H6" className="upper">
            VPN Profile
          </Typography>
          <Box className="box-hr" />
        </Box>
        <Box className="vpn-box">
          <div className="vpn-profile">
            <Typography variant="Subtitle1" className="typo-sub1">
              Optum
            </Typography>
            <TextField
              id="VPNApplianceOptum"
              label="VPN Appliance"
              variant="standard"
              sx={{ width: "240px" }}
              onChange={formik.handleChange}
              value={formik.values.VPNApplianceOptum}
              error={Boolean(formik.errors.VPNApplianceOptum)}
              helperText={formik.errors.VPNApplianceOptum}
            />
            <TextField
              
              label="Primary Peer Address"
              id="PrimaryPeerAddressOptum"
              variant="standard"
              sx={{ width: "240px" }}
              onChange={formik.handleChange}
              value={formik.values.PrimaryPeerAddressOptum}
              error={Boolean(formik.errors.PrimaryPeerAddressOptum)}
              helperText={formik.errors.PrimaryPeerAddressOptum}
            />
            <IpLabel
              name="Secondary Peer Address"
              id="Secondary Peer Address Optum"
              onChange={(value) => setOptumSecondary(value)}
            />
          </div>
          <div className="vpn-profile">
            <Typography variant="Subtitle1" className="typo-sub1">
              Costumer
            </Typography>
            <TextField
              id="costumerVpn"
              label="VPN Appliance*"
              variant="standard"
              sx={{ width: "240px" }}
              onChange={formik.handleChange}
              value={formik.values.costumerVpn}
              error={Boolean(formik.errors.costumerVpn)}
              helperText={formik.errors.costumerVpn}
            />
            <TextField
              label="Primary Peer Address"
              id="PrimaryPeerAddressCostumer"
              variant="standard"
              sx={{ width: "240px" }}
              onChange={formik.handleChange}
              value={formik.values.PrimaryPeerAddressCostumer}
              error={Boolean(formik.errors.PrimaryPeerAddressCostumer)}
              helperText={formik.errors.PrimaryPeerAddressCostumer}
            />
            <IpLabel
              name="Secondary Peer Address"
              id="Secondary Peer Address Costumer"
              onChange={(value) => setCostumerSecondary(value)}
            />
          </div>
        </Box>
        <Box className="picktrue-box">
          <Typography variant="Body1" className="typo-sub1">
            Is this a DR connection?
          </Typography>
          <PickTrue onChange={(value) => setDrconnection(value)} />
        </Box>
        <Box className="picktrue-box">
          <Typography variant="Body1" className="typo-sub1">
            Is Peer behind a NAT?
          </Typography>
          <PickTrue onChange={(value) => setBehindNAT(value)} />
        </Box>
      </Box>
    </FormControl>
  );
};

export default VpnInformation;
