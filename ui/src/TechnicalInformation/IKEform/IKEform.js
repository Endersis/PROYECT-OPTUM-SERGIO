import "./IKEform.css";
import  ControllableStates  from "../ui/ControllableStates";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Autocomplete } from "@mui/material";
import { TextField } from "@mui/material";
import { useContext, useState } from "react";
import { useFormContext } from "../../contexts/FormContext";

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
const saLifetime = ["3600 sec", "86400 sec", "28800 sec"];
const psk = ["PSK"];

const IKEform = () => {
  const { setEncryptionIKE } = useFormContext();
  const { setDhgroupIKE } = useFormContext();
  const { setHashrfIKE } = useFormContext();
  const { setSalifetimeIKE } = useFormContext();
  
  return (
    <div className="ikeIp-div">
      <Box className="title" py={4}>
        <Typography variant="H6" className="upper">
          IKE (ISAKMP phase 1)
        </Typography>
        <Box className="box-hr" />
      </Box>
      <Box className="control-box">
        <ControllableStates
          options={encryption}
          name="Encryption"
          wid="240px"
          onChange={(value)=>setEncryptionIKE(value)}
        />
        <ControllableStates 
          options={dhGroup} 
          name="DH Group" 
          wid="240px" 
          onChange={(value)=>setDhgroupIKE(value)}
        />
      </Box>
      <Box className="control-box">
        <ControllableStates 
          options={hashRf} 
          name="Hash/RF" 
          wid="240px" 
          onChange={(value)=>setHashrfIKE(value)}
        />
        <ControllableStates
          options={saLifetime}
          name="SA Lifetime"
          wid="240px"
          onChange={(value)=>setSalifetimeIKE(value)}
        />
      </Box>
      <Autocomplete
        id="Authetication"
        disableCloseOnSelect
        value="PSK"
        options={psk}
        sx={{ width: "100%" }}
        renderInput={(params) => (
          <TextField {...params} label="Authetication" variant="standard" />
        )}
      />
    </div>
  );
};

export default IKEform;