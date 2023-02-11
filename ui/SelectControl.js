import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import { useState } from "react";

const SelectControl = (props) => {
    const { options, name, wid, onChange } = props;
    const [value, setValue] = useState("");
  
    const onChangeValue = (newValue) => {
      setValue(newValue);
      onChange(newValue);
    };
  
    return (
        <Autocomplete
          value={value}
          onChange={(event, newValue) => onChangeValue(newValue)}
          id={name}
          disableCloseOnSelect
          options={options}
          sx={{ width: wid }}
          renderInput={(params) => (
            <TextField {...params} label={name} variant="standard" />
          )}
        />
    );
  };
  
  export default SelectControl;