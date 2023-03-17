import { ThemeProvider } from "@mui/material/styles";
import { theme } from "./Theme";
import { Box } from "@mui/system";
import { FormProvider } from "./contexts/FormContext";
import ActionButtons from "./ActionButtons/ActionButtons";
import GeneralInformation from "./GeneralInformation/GeneralInformation";
import TechnicalInformation from "./TechnicalInformation/Technical";
import Connections from "./Connection/Connections";
import "./App.css";
import { Container } from "@mui/material";

const App = () => {
  return (
    <ThemeProvider theme={theme}>
      <FormProvider>
        <Container fixed>
          <Box className="container">
            <ActionButtons />
            <GeneralInformation />
            <TechnicalInformation />
            <Connections />
          </Box>
        </Container>
      </FormProvider>
    </ThemeProvider>
  );
};

export default App;
