
import ButtonPython from "./ButtonPython";
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { Technical } from "./Technical";
import { theme } from "./Theme";

 export const App = () =>{  
  return (
    <ThemeProvider theme={theme}>
      
      <Technical /> 
    </ThemeProvider>
  );
}

