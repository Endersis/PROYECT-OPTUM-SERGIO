import TextField from "@mui/material/TextField";
import { useState } from "react";

const IpLabel = (props) => {
  const {onChange} = props;
  
  const [helperText, setHelperText] = useState("");
  const [error, setError] = useState(false);

  const isValidIP = (ip) => {
    return /\b(?:(?:2(?:[0-4][0-9]|5[0-5])|[0-1]?[0-9]?[0-9])\.){3}(?:(?:2([0-4][0-9]|5[0-5])|[0-1]?[0-9]?[0-9]))\b/gi.test(
      ip
    );
  };

  return (
    <TextField
      error={error}
      value={props.value}
      id={props.id}
      label={props.name}
      variant="standard"
      sx={{ width: "240px" }}
      helperText={helperText}
      onChange={(e, newValue) => {
        if(isValidIP(e.target.value) || e.target.value === ""){
          setHelperText(""); 
          setError(false);
        }else{
          setHelperText("the format must be X.X.X.X"); 
          setError(true);
        }
      
         onChange && onChange(e.target.value);
        }
      }
    />
  );
};

export default IpLabel;
