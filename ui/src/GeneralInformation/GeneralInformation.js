import React, { useEffect } from "react";
import { TextControl, SelectControl } from "./Formulario";
import DateControl from "./Date";
import "./formulario.css";
import { Stack, TextField, Box } from '@mui/material';
import { useFormContext } from "../contexts/FormContext";
import PushConfig from "./ActionButtons/PushConfig/PushConfig";
import FirewallRules from "./ActionButtons/FWrules/FWrules";

const VPN = ["Routed-based", "Policy Based"];
const Scope = ["ECC", "RNH"];
const IKE = ["IKEv1", "IKEv2"];
const DataCenter = ["CTC", "ELR", "PLY"];
const RNHtype = ["Standard solution","Shared Solution"];

const GeneralInformation = () => {
  const { scopeOfService, setScopeOfService,
          setRitm,
          setOptumPrimary,
          thirdParty ,setThirdParty,
          dataCenter, setDataCenter,
          setEccEnginner,
          setVpnType,
          setIkeVersion,
          setBPN,
          setFirewall,
          setSUID } = useFormContext();

  useEffect(() => {
    if ((dataCenter === "CTC")) {
      setFirewall("Pan-mn011-ecc");
      setOptumPrimary("168.183.70.9");
    } else if ((dataCenter === "ELR")) {
      setFirewall("Pan-mn053-ecc");
      setOptumPrimary("149.111.133.9");
    } else if (dataCenter === "PLY") {
      setFirewall("Pan-mn013-ecc");
      setOptumPrimary("168.183.136.9");
    }
      // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataCenter]);

  useEffect(() => {
    setSUID(thirdParty.trim().replace(/ /g,"_").toLowerCase());
      // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [thirdParty]);

  useEffect(() => {
    setScopeOfService("ECC");
      // eslint-disable-next-line react-hooks/exhaustive-deps
  },[])
  return (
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
          <TextControl
            wid="auto"
            name="RITM Number"
            id="RITM-Number"
            onChange={(value) => setRitm(value)}
          />
          <DateControl name="DateControl" id="DateControl" />
          <TextControl
            wid="auto"
            name="Third Party"
            id="Third-party"
            onChange={(value) => setThirdParty(value)}
          />
          <SelectControl
            wid="auto"
            name="Data Center"
            id="Date-Center"
            onChange={(value) => setDataCenter(value)}
            option={DataCenter}

          />
        </div>
        <div className="columns">
          <TextControl
            wid="auto"
            name="ECC Engineer"
            id="ECC-Engineer"
            onChange={(value) => setEccEnginner(value)} />
          <SelectControl
            wid="auto"
            name="VPN Type"
            option={VPN}
            onChange={(value) => setVpnType(value)}
            id="VPN-Type"

          />
          <SelectControl
            wid="auto"
            name="Scope of Service"
            option={Scope}
            onChange={(value) => setScopeOfService(value)}
            id="Scope-of-Service"

          />
          <SelectControl
            wid="auto"
            name="IKE Version"
            option={IKE}
            onChange={(value) => setIkeVersion(value)}
            id="IKE-Version"

          />
        </div>

        <Stack spacing={1} sx={{ width: "100%" }}>
          {scopeOfService === "RNH" && (
            <Box className="dropRNH">
              <TextField
              id="Business-Partner-Name"
              label="Business Partner Name"
              variant="standard"
              sx={{ width: "100%" }}
              onChange={(e) => setBPN(e.target.value)}
            />
              <SelectControl
              wid="auto"
              name="RNH Type"
              option={RNHtype}
              onChange={(value) => setIkeVersion(value)}
              id="IKE-Version"
            />
            </Box>
          )}
        </Stack>
      </Box>
    </Box>
  );
};

export default GeneralInformation;
