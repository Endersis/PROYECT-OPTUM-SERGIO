import ButtonPython from "./ButtonPython";
import "./styles.css";
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { Tecnical } from "./Tecnical";
import { theme } from "./Theme";

 export const App = () =>{  
  return (
    <ThemeProvider theme={theme}>
      <Tecnical />
    </ThemeProvider>
  );
}

