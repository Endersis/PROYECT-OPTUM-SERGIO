import { ThemeProvider } from '@mui/material/styles';
import { theme } from "./Theme";
import { Box } from "@mui/system";
import { FormProvider } from "./contexts/FormContext";
import Title from './Title/Title';
import GeneralInformation from "./GeneralInformation/GeneralInformation";
import TechnicalInformation from "./TechnicalInformation/Technical";
import Connections from "./Connection/Connections";
import "./App.css";
import { Container, Tab, Tabs } from '@mui/material';
import { useState } from 'react';
import TabPanel, { a11yTabProps } from './utilities/TabPanel';
import SendCommands from './SendCommands/SendCommands';
import SwipeableViews from 'react-swipeable-views';
import VpnConfigurationFinder from './VpnConfigurationFinder/VpnConfigurationFinder';
import { FormikProvider } from './contexts/FormikContext';

const App = () => {
  const [value, setValue] = useState(0);
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <ThemeProvider theme={theme}>
      <FormProvider>
        <Container fixed>
          <Box className="container">
            <Title />
            <Box className="tabs-wrapper">
              <Tabs centered value={value} onChange={handleChange} aria-label="basic tabs example">
                <Tab label="General Form" {...a11yTabProps(0)} />
                <Tab label="Send Commands" {...a11yTabProps(1)} />
                <Tab label="VPN Configuration Finder" {...a11yTabProps(2)} />
              </Tabs>
            </Box>
            <SwipeableViews
                axis={theme.direction === 'rtl' ? 'x-reverse' : 'x'}
                index={value}
                onChangeIndex={index => setValue(index)}
            >
              <TabPanel value={value} index={0} dir={theme.direction}>
                <FormikProvider>
                  <GeneralInformation />
                  <TechnicalInformation />
                </FormikProvider>
                <Connections />
              </TabPanel>
              <TabPanel value={value} index={1} dir={theme.direction}>
                <SendCommands />
              </TabPanel>
              <TabPanel value={value} index={2} dir={theme.direction}>
                <VpnConfigurationFinder />
              </TabPanel>
            </SwipeableViews>
          </Box>
        </Container>
      </FormProvider>
    </ThemeProvider>
  );
};

export default App;
