import ButtonPython from "./ButtonPython";
import "./stylesTechnical.css";
import { PickButton } from "./ui/PickButton";
import { PickTrue } from "./ui/PickTrue";
import { ControllableStates, Iplabel} from "./ui/AutoComplete";
import { Button, Divider } from "@mui/material";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import { useState, useEffect } from "react";
import Container from "@mui/material/Container";
import * as React from "react";
import Typography from "@mui/material/Typography";

import { spacing } from "@mui/system";

const encryption = ["AES-256", "AES-CBC-256", "AES-GCM-256"];
const hashRf = ["SHA-256", "SHA-512", "SHA-384", "SHA-1"];
const dhGroup = [
  "DH Group 14",
  "DH Group 24",
  "DH Group 20",
  "DH Group 21",
  "DH Group 19",
  "DH Group 5",
];
const pfs = [
  "DH Group 14",
  "DH Group 24",
  "DH Group 20",
  "DH Group 21",
  "DH Group 19",
  "DH Group 5",
  "Disabled",
];
const saLifetime = ["3600 sec", "86400 sec", "28800 sec"];

export const TechnicalInformation = () => {
  const [bytes, setBytes] = useState("");
  const [psk, setPsk] = useState("");

  return (
    <div>
      <Container fixed disableGutters>
        <Box className="tecInf" sx={{ py: 12, px: 6 }}>
          <Box className="prueba" sx={{ px: 6 }}>
            <div>
              <h2>Technical Information</h2>
            </div>
          </Box>
          <Box className="formRow1" sx={{ p: 6 }}>
            <Box className="frame45">
              <Box className="title" sx={{ py: 4 }}>
                <Typography variant="H6" className="upper">
                  VPN Profile
                </Typography>
                <Box className="rectangle4" />
              </Box>
              <Box className="frame44">
                <div className="vpn-profile">
                  <Typography variant="Subtitle1" className="typo-sub1">
                    Optum
                  </Typography>
                  <TextField
                    id="VPN Appliance"
                    label="VPN Appliance"
                    variant="standard"
                    sx={{ width: "240px" }}
                  />
                  <Iplabel name="Primary Peer Address" />
                  <Iplabel name="Secondary Peer Address" />
                </div>
                <div className="vpn-profile">
                  <Typography variant="Subtitle1" className="typo-sub1">
                    Costumer
                  </Typography>
                  <TextField
                    id="VPN Appliance"
                    label="VPN Appliance"
                    variant="standard"
                    sx={{ width: "240px" }}
                  />
                  <Iplabel name="Primary Peer Address" />
                  <Iplabel name="Secondary Peer Address" />
                </div>
              </Box>
              <Box className="frame28-27">
                <Typography variant="Body1" className="typo-sub1">
                  Is this a DR connection?
                </Typography>
                <PickTrue />
              </Box>
              <Box className="frame28-27">
                <Typography variant="Body1" className="typo-sub1">
                  Is Peer behind a NAT?
                </Typography>
                <PickTrue />
              </Box>
            </Box>
            <Box className="frame43">
              <div className="frame52-46">
                <Box className="title" sx={{ py: 4 }}>
                  <Typography variant="H6" className="upper">
                    IPSec (Phase2) Settings
                  </Typography>
                  <Box className="rectangle4" />
                </Box>
                <Box className="frame51-50">
                  <ControllableStates
                    options={encryption}
                    name="Encryption"
                    wid="240px"
                  />
                  <ControllableStates options={pfs} name="PFS" wid="240px" />
                </Box>
                <Box className="frame51-50">
                  <ControllableStates
                    options={hashRf}
                    name="Hash/RF"
                    wid="240px"
                  />
                  <ControllableStates
                    options={saLifetime}
                    name="SA lifetime"
                    wid="240px"
                  />
                </Box>
                <Box className="frame49">
                  <TextField
                    id="psk"
                    label="PSK"
                    variant="standard"
                    type="search"
                    value={psk}
                    onChange={(e) => setPsk(e.target.value)}
                    sx={{ width: "376px" }}
                  />

                  <Button
                    onClick={() => {
                      var a = new Uint8Array(bytes);
                      window.crypto.getRandomValues(a);
                      setPsk(btoa(String.fromCharCode.apply(null, a)));
                    }}
                    className="bot"
                    variant="contained"
                    color="inherit"
                    disableElevation
                  >
                    Generate
                  </Button>
                </Box>
                <Box className="frame27">
                  <Typography variant="Body1" className="typo-sub1">
                    PSK Lenght
                  </Typography>
                  <PickButton
                    wid="328px"
                    onChange={(value) => setBytes(value)}
                  />
                </Box>
              </div>
              <div className="frame52-46">
                <Box className="title" sx={{ py: 4 }}>
                  <Typography variant="H6" className="upper">
                    IKE (ISAKMP phase 1)
                  </Typography>
                  <Box className="rectangle4" />
                </Box>
                <Box className="frame51-50">
                  <ControllableStates
                    options={encryption}
                    name="Encryption"
                    wid="240px"
                  />
                  <ControllableStates
                    options={dhGroup}
                    name="DH Group"
                    wid="240px"
                  />
                </Box>
                <Box className="frame51-50">
                  <ControllableStates
                    options={hashRf}
                    name="Hash/RF"
                    wid="240px"
                  />
                  <ControllableStates
                    options={saLifetime}
                    name="SA Lifetime"
                    wid="240px"
                  />
                </Box>
                <ControllableStates
                  options={hashRf}
                  name="Authentication"
                  wid="504px"
                />
              </div>
            </Box>
          </Box>
        </Box>
      </Container>
    </div>
  );
};
