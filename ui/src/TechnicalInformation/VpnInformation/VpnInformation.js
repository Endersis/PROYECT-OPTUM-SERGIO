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
import { FormControl } from "@mui/material";
import { useFormikContext } from '../../contexts/FormikContext';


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
  const { setOptumVPN,optumVPN,
          optumPrimary,setOptumPrimary,
          setOptumSecondary,
          setCostumerVPN,
          setCostumerPrimary,
          setCostumerSecondary,
          setDrconnection,
          dataCenter,
          setBehindNAT } = useFormContext();
  const { setVpnProfileFormik } = useFormikContext();

  const formik = useFormik({
    initialValues: {
      VPNApplianceOptum: "",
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
    setVpnProfileFormik(formik);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formik.values]);

  useEffect(() => {
    if(optumPrimary !== "")
    {formik.setFieldValue("PrimaryPeerAddressOptum", optumPrimary);}
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [optumPrimary]);

  useEffect(() => {
    if(optumVPN !== "")
    {formik.setFieldValue("VPNApplianceOptum", optumVPN);}
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [optumVPN,dataCenter]);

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
              label="VPN Appliance *"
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
              label="VPN Appliance *"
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
