import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";

const ControllableStates = (props) => {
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

export default ControllableStates;