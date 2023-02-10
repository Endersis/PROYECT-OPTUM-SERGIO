import ButtonPython from "./ButtonPython";
import "./styles.css";
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { Tecnical } from "./Tecnical";
import { theme } from "./Theme";



function App() {
  
 
  return (
    <ThemeProvider theme={theme}>
      <Tecnical />
    </ThemeProvider>
     //<ButtonPython/>
  );
}

export default App;
