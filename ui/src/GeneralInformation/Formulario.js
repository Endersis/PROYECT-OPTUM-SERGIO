import { Autocomplete, TextField } from "@mui/material";
import { Stack } from "@mui/system";
import React, { useState } from "react";

export const TextControl = (props)=> {
  const{name, wid, id, onChange,error,helperText} = props;
  return (
    <div>
      <Stack spacing={1} sx={{ width: "246px" }}>
        <TextField
          helperText ={helperText}
          error = {error}
          id={id}
          label={name}
          variant="standard"
          sx={{ width: wid }}
          onChange={(e) => { onChange && onChange(e.target.value)}}
        />
      </Stack>
    </div>
  );
}
export const SelectControl =(props)=> {
  const { wid, name, option, onChange, id,error,helperText } = props;
  const [value, setValue] = useState("");
  const [inputValue, setInputValue] = useState("");

  const onChangeValue = (newValue) => {
    setValue(newValue);
    onChange(newValue);
  };

  return (
    <div>
      <Stack spacing={1} sx={{ width: "246px" }}>
        <Autocomplete
          value={value}
          onChange={(event, newValue) => onChangeValue(newValue)}
          inputValue={inputValue}
          onInputChange={(event, newInputValue) => {
            setInputValue(newInputValue);
          }}
          id={id}
          isOptionEqualToValue={(option, value) => option.value === value.value }
          disableCloseOnSelect
          options={option}
          helperText ={helperText}
          sx={{ width: wid }}
          error ={error}
          renderInput={(params) => (
            <TextField {...params} label={name} variant="standard" />
          )}
        />
      </Stack>
    </div>
  );
}

