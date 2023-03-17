import "./IPSecForm.css";
import PickButton from "../ui/PickButton";
import ControllableStates from "../ui/ControllableStates";
import { Button } from "@mui/material";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import { useState } from "react";
import Typography from "@mui/material/Typography";
import { useFormContext } from "../../contexts/FormContext";

const encryption = ["AES-256", "AES-CBC-256", "AES-GCM-256"];
const hashRf = ["SHA-256", "SHA-512", "SHA-384", "SHA-1"];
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

const IPSecForm = () => {
  const [bytes, setBytes] = useState("");
  const { psk,setPsk } = useFormContext();
  const { encryptionIPSec ,setEncryptionIPSec } = useFormContext();
  const { setPfsIPSec } = useFormContext();
  const { setHashrfIPSec } = useFormContext();
  const { setSalifetimeIPSec } = useFormContext();

  const PSK = (byte) =>{
         var a = new Uint8Array(byte);
         window.crypto.getRandomValues(a);
    return btoa(String.fromCharCode.apply(null, a))
  }

  return (
    <div className="ikeIp-div">
      <Box className="title" py={4}>
        <Typography variant="H6" className="upper">
          IPSec (Phase2) Settings
        </Typography>
        <Box className="box-hr" />
      </Box>
      <Box className="control-box">
        <ControllableStates
          options={encryption}
          name="Encryption"
          wid="240px" 
          onChange={(value)=>setEncryptionIPSec(value)}/>
        <ControllableStates 
          options={pfs} 
          name="PFS" 
          wid="240px" 
          onChange={(value)=>setPfsIPSec(value)}/>
      </Box>
      <Box className="control-box">
        <ControllableStates 
          options={hashRf} 
          name="Hash/RF" 
          wid="240px" 
          onChange={(value)=>setHashrfIPSec(value)}/>
        <ControllableStates
          options={saLifetime}
          name="SA lifetime"
          wid="240px" 
          onChange={(value)=>setSalifetimeIPSec(value)}/>
      </Box>
      <Box className="psk-box">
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
          onClick={() => {setPsk(PSK(bytes))}}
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
  );
};

export default IPSecForm;