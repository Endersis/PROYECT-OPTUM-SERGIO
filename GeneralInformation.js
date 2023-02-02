import React, { useState } from "react";
import { Fields, FieldsOptions, Condicional } from "./Formulario2";
import Date from "./Date";
import "./formulario.css";
import { Stack, Box } from "@mui/system";
import { Container, Grid, spacing } from "@mui/material";
const VPN = ["Routed-based", "Policy Based"];
const Scope = ["ECC", "RNH"];
const IKE = ["IKEv1", "IKEv2"];

function GeneralInformation2() {
  const [scopeOfService, setScopeOfService] = useState("RNH");
  return (
    <>
      <Container className="containerP" sx={{ py: 12, px: 6 }}>
        <Container className="boxInformation" sx={{ py: 0, px: 6 }}>
          <h1 className="generalInformation">General Information</h1>
        </Container>

        <Container className="box" sx={{ py: 0, px: 6 }}>
         
            <div className="columnas" sx={{px:6}}>
              <Fields wid="auto" name="RITM Number" />
              <Date wid="auto" name="Date" />
              <Fields wid="auto" name="Third Party" />
              <FieldsOptions wid="auto" name="Data Center" option={VPN} />
            </div>
            <div className="columnas"sx={{py:6,px:6}}>
              <Fields wid="auto" name="ECC Engineer" />
              <FieldsOptions wid="auto" name="VPN Type" option={VPN} />
              <FieldsOptions
                wid="auto"
                name="Scope of Service"
                option={Scope}
                onChange={(value) => setScopeOfService(value)}
              />
              <FieldsOptions wid="auto" name="IKE Version" option={IKE} />
            </div>

            <div className="margen">
              {scopeOfService === "RNH" && (
                <Condicional wid="auto" name="Business Partner Name" />
              )}
            </div>
         
        </Container>
      </Container>
    </>
  );
}

export default GeneralInformation2;
