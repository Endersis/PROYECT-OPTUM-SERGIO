import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import { useState } from "react";

export const SelectControl = (props) => {
  const { options, name, wid, onChange } = props;

  const [value, setValue] = useState("");
  const [inputValue, setInputValue] = useState("");

  const onChangeValue = (newValue) => {
    setValue(newValue);
    onChange(newValue);
  };

  return (
    <div>
      <Autocomplete
        value={value}
        onChange={(event, newValue) => onChangeValue(newValue)}
        inputValue={inputValue}
        id="VPN-Type"
        disableCloseOnSelect
        options={options}
        sx={{ width: wid }}
        renderInput={(params) => (
          <TextField {...params} label={name} variant="standard" />
        )}
      />
    </div>
  );
};

export const Iplabel = (props) => {
  const isValidIP = (ip) => {
    return /\b(?:(?:2(?:[0-4][0-9]|5[0-5])|[0-1]?[0-9]?[0-9])\.){3}(?:(?:2([0-4][0-9]|5[0-5])|[0-1]?[0-9]?[0-9]))\b/gi.test(
      ip
    );
  };
  const [vali, setVali] = useState("");
  const [err, setErr] = useState(false);
  return (
    <TextField
      error={err}
      id="RITM-Number"
      label={props.name}
      variant="standard"
      sx={{ width: "240px" }}
      helperText={vali}
      onChange={(e) =>
        isValidIP(e.target.value) || e.target.value === ""
          ? setVali("") + setErr(false)
          : setVali("the format must be X.X.X.X") + setErr(true)
      }
    />
  );
};

export const ControllableStates = (props) => {
  const { options, name, wid } = props;
  return (
    <Autocomplete
      id="VPN-Type"
      disableCloseOnSelect
      options={options}
      sx={{ width: wid }}
      renderInput={(params) => (
        <TextField {...params} label={name} variant="standard" />
      )}
    />
  );
};
