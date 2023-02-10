import * as React from "react";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import { useState, useEffect } from "react";
import "./stylesTechnical.css";

export const ControllableStates2 = (props) => {
  const { options, name, wid, onChange } = props;

  const [value, setValue] = React.useState("");
  const [inputValue, setInputValue] = React.useState("");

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
        onInputChange={(event, newInputValue) => {
          setInputValue(newInputValue);
        }}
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

export const Textlabel = (props) => {
  return (
    <TextField
      id="RITM-Number"
      label={props.name}
      variant="standard"
      sx={{ width: props.wid }}
    />
  );
};

export const Iplabel = (props) => {
  function isValidIP(str) {
    let verdad = str.split(".");
    let i = 0;
    if (verdad.length !== 4) return false;
    for (i in verdad) {
      if (
        !/^\d+$/g.test(verdad[i]) ||
        +verdad[i] > 255 ||
        +verdad[i] < 0 ||
        /^[0][0-9]{1,2}/.test(verdad[i])
      )
        return false;
    }
    return true;
  }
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

export const PickButton = (props) => {
  const { wid, onChange } = props;
  const [value, setValue] = useState("");
  const onChangeValue = (newValue) => {
    setValue(newValue);
    onChange(newValue);
  };
  return (
    <RadioGroup
      value={value}
      onChange={(event, newValue) => onChangeValue(newValue)}
      row
      aria-labelledby="demo-row-radio-buttons-group-label"
      name="row-radio-buttons-group"
      sx={{ width: wid ,typography: 'body1'}}
    >
      <FormControlLabel value={12} control={<Radio />} label="12 bytes" />
      <FormControlLabel value={24} control={<Radio />} label="24 bytes" />
      <FormControlLabel value={64} control={<Radio />} label="64 bytes" />
    </RadioGroup>
  );
};

export const PickTrue=(props) =>{
  return (
    <RadioGroup
      className="typo-sub1"
      row
      aria-labelledby="demo-row-radio-buttons-group-label"
      name="row-radio-buttons-group"
      sx={{ width: props.wid }}
    >
      <FormControlLabel value={true} control={<Radio />} label="Yes" />
      <FormControlLabel value={false} control={<Radio />} label="No" />
    </RadioGroup>
  );
}

export const ControllableStates=(props) => {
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
}
