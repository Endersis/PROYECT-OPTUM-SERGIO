import { useState } from "react";
import { Radio } from "@mui/material";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";

const PickButton = (props) => {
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
        sx={{ width: wid, typography: "body1" }}
      >
        <FormControlLabel value={12} control={<Radio />} label="12 bytes" />
        <FormControlLabel value={24} control={<Radio />} label="24 bytes" />
        <FormControlLabel value={64} control={<Radio />} label="64 bytes" />
      </RadioGroup>
    );
  };
  
  export default PickButton;
  