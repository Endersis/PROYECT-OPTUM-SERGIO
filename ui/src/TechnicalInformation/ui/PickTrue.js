import { Radio } from "@mui/material";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import { useState } from "react";

const PickTrue = (props) => {
  const { onChange } = props;
  const [value, setValue] = useState("");
  const onChangeValue = (newValue) => {
    setValue(newValue);
    onChange(newValue);
  };
  
  
  return (
      <RadioGroup
        value={value}
        onChange={(event,newValue) => onChangeValue(newValue)}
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
  };

export default PickTrue;  