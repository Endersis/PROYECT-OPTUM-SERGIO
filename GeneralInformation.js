import React, { useState } from "react";
import { TextControl, SelectControl } from "./Formulario";
import DateControl from "./Date";
import "./formulario.css";
import { Container, Stack, TextField } from "@mui/material";
const VPN = ["Routed-based", "Policy Based"];
const Scope = ["ECC", "RNH"];
const IKE = ["IKEv1", "IKEv2"];

const GeneralInformation = () => {
  const [scopeOfService, setScopeOfService] = useState("RNH");
  return (
    <>
      <Container className="form-container" sx={{ py: 12, px: 6 }}>
        <Container className="box-Information" sx={{ py: 0, px: 6 }}>
          <h1 className="general-Information">General Information</h1>
        </Container>

        <Container className="box" sx={{ py: 0, px: 6 }}>
          <div className="columns" sx={{ px: 6 }}>
            <TextControl wid="auto" name="RITM Number" id="RITM-Number" />
            <DateControl wid="auto" name="DateControl" id="DateControl" />
            <TextControl wid="auto" name="Third Party" id="Third-party" />
            <SelectControl
              wid="auto"
              name="Data Center"
              id="Date-Center"
              option={VPN}
            />
          </div>
          <div className="columns" sx={{ py: 6, px: 6 }}>
            <TextControl wid="auto" name="ECC Engineer" id="ECC-Engineer" />
            <SelectControl
              wid="auto"
              name="VPN Type"
              option={VPN}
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
              id="IKE-Version"
            />
          </div>

          <Stack spacing={1} sx={{ width: "100%" }}>
            {scopeOfService === "RNH" && (
              <TextField
                id="Business-Partner-Name"
                label="Business Partner Name"
                variant="standard"
                sx={{ width: "auto" }}
              />
            )}
          </Stack>
        </Container>
      </Container>
    </>
  );
};

export default GeneralInformation;
