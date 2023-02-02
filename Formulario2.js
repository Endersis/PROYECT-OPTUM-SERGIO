
import { Autocomplete, TextField } from "@mui/material";
import { Stack } from "@mui/system";
import * as React from 'react';


export function Fields(props) {
  return (
    <div>
      <Stack spacing={1} sx={{ width: 270 }}>
        <TextField
          id="RITM-Number"
          label={props.name}
          variant="standard"
          sx={{width:props.wid}}
        />
      </Stack>
    </div>
  );
}
export function FieldsOptions(props) {
  const {wid,name,option,onChange}=props;  
  

  const [value, setValue] = React.useState("");
  const [inputValue, setInputValue] = React.useState("");

  const onChangeValue = (newValue) => {
      setValue(newValue);
      onChange(newValue);
      
  }

  return (
    <div>
      <Stack spacing={1} sx={{width:270}}>
      <Autocomplete
        value={value}
        onChange={(event, newValue) => onChangeValue(newValue)}
        inputValue={inputValue}
        onInputChange={(event, newInputValue) => {
          setInputValue(newInputValue);
        }}
        id="VPN-Type"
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
export function Condicional(props)
{
  

    return(
        
        <div  >
        
        <Stack spacing={1} sx={{width:1152}}>
        <TextField
          id="Business-Partner-Name"
          label={props.name}
          variant="standard"
          sx={{width:props.wid}}
        />
      </Stack>
      

          
        </div>
      
    );
  }
  
             
             
          
         

            


