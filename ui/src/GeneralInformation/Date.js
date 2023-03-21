import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import React, { useState } from "react";
import { Stack } from "@mui/system";


export const DateControl = (props) => {
  const { name } = props;
  const [value, setValue] = useState(null);
  return (
    <div>
      <Stack sx={{ width: "246px" }}>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            label={name}
            value={value}
            onChange={(newValue) => setValue(newValue)}
            componentsProps={{ textField: { variant: "standard" } }}
          />
        </LocalizationProvider>
      </Stack>
    </div>
  );
};
export default DateControl;
