import React from "react";
import Connections from "./Connections";
import { createTheme, ThemeProvider } from "@mui/material";
import GeneralInformation from "./GeneralInformation";
import theme from "./theme";
import './formulario.css'



 

const App =() => {

  return (
    <div>
      <ThemeProvider
        theme= {theme}
        className = "app-container">
        <GeneralInformation/>
      </ThemeProvider>
    </div>
  );
}

export default App;
