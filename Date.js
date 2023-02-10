import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import React, { useState } from "react";
import { TextField } from "@mui/material";
import { Stack } from "@mui/system";

export const DateControl= (props)=> {
  const{name, wid} = props;
  const [value, setValue] = useState(null);
  return (
    <div >
        <Stack sx={{ width: 270 }}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DatePicker
          label={name}
          value={value}
          sx={wid}
          onChange={(newValue) => setValue(newValue)}
          renderInput={(params) => <TextField {...params} variant="standard" />}
        />
      </LocalizationProvider>
      </Stack>
    </div>
  );
}
export default DateControl;
