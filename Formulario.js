import { Autocomplete, TextField } from "@mui/material";
import { Stack } from "@mui/system";
import React, { useState } from "react";

export const TextControl = (props)=> {
  const{name, wid, id}=props;
  return (
    <div>
      <Stack spacing={1} sx={{ width: 270 }}>
        <TextField
          id={id}
          label={name}
          variant="standard"
          sx={{ width: wid }}
        />
      </Stack>
    </div>
  );
}
export const FieldsOptions =(props)=> {
  const { wid, name, option, onChange, id } = props;

  const [value, setValue] = useState("");
  const [inputValue, setInputValue] = useState("");

  const onChangeValue = (newValue) => {
    setValue(newValue);
    onChange(newValue);
  };

  return (
    <div>
      <Stack spacing={1} sx={{ width: 270 }}>
        <Autocomplete
          value={value}
          onChange={(event, newValue) => onChangeValue(newValue)}
          inputValue={inputValue}
          onInputChange={(event, newInputValue) => {
            setInputValue(newInputValue);
          }}
          id={id}
          disableCloseOnSelect
          options={option}
          sx={{ width: wid }}
          renderInput={(params) => (
            <TextField {...params} label={name} variant="standard" />
          )}
        />
      </Stack>
    </div>
  );
}

