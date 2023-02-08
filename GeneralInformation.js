import React, { useState } from "react";
import { TextControl, FieldsOptions } from "./Formulario";
import DateControl from "./Date";
import "./formulario.css";
import { Container, Stack, TextField } from "@mui/material";
const VPN = ["Routed-based", "Policy Based"];
const Scope = ["ECC", "RNH"];
const IKE = ["IKEv1", "IKEv2"];

const GeneralInformation =()=> {
  const [scopeOfService, setScopeOfService] = useState("RNH");
  return (
    <>
      <Container className="form-container" sx={{ py: 12, px: 6 }}>
        <Container className="boxInformation" sx={{ py: 0, px: 6 }}>
          <h1 className="generalInformation">General Information</h1>
        </Container>

        <Container className="box" sx={{ py: 0, px: 6 }}>
          <div className="columnas" sx={{ px: 6 }}>
          <TextControl wid="auto" name="RITM Number" />
            <DateControl wid="auto" name="Date" />
            <TextControl wid="auto" name="Third Party" />
            <FieldsOptions wid="auto" name="Data Center" option={VPN} />
          </div>
          <div className="columnas" sx={{ py: 6, px: 6 }}>
            <TextControl wid="auto" name="ECC Engineer" />
            <FieldsOptions wid="auto" name="VPN Type" option={VPN} />
            <FieldsOptions
              wid="auto"
              name="Scope of Service"
              option={Scope}
              onChange={(value) => setScopeOfService(value)}
            />
            <FieldsOptions wid="auto" name="IKE Version" option={IKE} />
          </div>

          <Stack spacing={1} sx={{ width: 1152 }}>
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
}

export default GeneralInformation;
