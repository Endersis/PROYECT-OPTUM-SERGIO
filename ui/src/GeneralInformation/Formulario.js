import { Autocomplete, TextField } from "@mui/material";
import { Stack } from "@mui/system";
import React, { useEffect, useState } from "react";

export const TextControl = (props)=> {
  const{name, wid, id, onChange} = props;
  return (
    <div>
      <Stack spacing={1} sx={{ width: "246px" }}>
        <TextField
          id={id}
          label={name}
          variant="standard"
          sx={{ width: wid }}
          onChange={(e, newValue) => { onChange && onChange(e.target.value)}}
        />
      </Stack>
    </div>
  );
}
export const SelectControl =(props)=> {
  const { wid, name, option, onChange, id } = props;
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
          sx={{ width: wid }}
          renderInput={(params) => (
            <TextField {...params} label={name} variant="standard" />
          )}
        />
      </Stack>
    </div>
  );
}

