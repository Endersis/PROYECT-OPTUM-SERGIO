import React from "react";
import Connections from "./Connections";
import CustomizedInputs from "./BotonesRact";
import { createTheme, ThemeProvider } from "@mui/material";
import GeneralInformation2 from "./GeneralInformation";
const theme = createTheme({
  palette: {
    primary: {
      main: '#FF612B',
      dark:'#B2431E',
      light:'#FF8055',
      contrastText:'#FFFFFF',

    },
    secondary: {
      main: '#002677',
      dark: '#001A53',
      light: '#D9F6FA',
      contrastText:'#FFFFFF',
    },
    error: {
      main: '#D32F2F',
    },
    background:{
      paper:'#FFFFFF',
      default:'#FAFAFA',

    },

  },
  spacing: 4,
  
  
});
function App() {
 

  return (
    <div>
      <ThemeProvider theme={theme} sx={{backgroundColor: '#EFEFEE', position:'absolute',m:10}}>
    <GeneralInformation2/>
    </ThemeProvider>
    </div>
  );
}

export default App;
