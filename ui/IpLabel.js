import TextField from "@mui/material/TextField";
import { useState } from "react";

const IpLabel = (props) => {
    const isValidIP = (ip) => {
      return /\b(?:(?:2(?:[0-4][0-9]|5[0-5])|[0-1]?[0-9]?[0-9])\.){3}(?:(?:2([0-4][0-9]|5[0-5])|[0-1]?[0-9]?[0-9]))\b/gi.test(
        ip
      );
    };
    const [helperText, setHelperText] = useState("");
    const [error, setError] = useState(false);
    return (
      <TextField
        error={error}
        id={props.id}
        label={props.name}
        variant="standard"
        sx={{ width: "240px" }}
        helperText={helperText}
        onChange={(e) =>
          isValidIP(e.target.value) || e.target.value === ""
            ? setHelperText("") + setError(false)
            : setHelperText("the format must be X.X.X.X") + setError(true)
        }
      />
    );
  };
  
  export default IpLabel;