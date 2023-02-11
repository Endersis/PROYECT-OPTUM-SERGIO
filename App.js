import ButtonPython from "./ButtonPython";
import { ThemeProvider, createTheme } from '@mui/material/styles';
import TechnicalInformation from "./Technical";
import { theme } from "./Theme";

const App = () =>{  
  return (
    <ThemeProvider theme={theme}>
      <TechnicalInformation />
    </ThemeProvider>
  );
}

export default App;

