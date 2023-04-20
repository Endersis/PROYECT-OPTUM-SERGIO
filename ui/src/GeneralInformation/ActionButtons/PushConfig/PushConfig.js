import { Drawer, Box, Button, Typography } from '@mui/material';
import { useState } from 'react';
import './PushConfig.css';
import { saveAs } from 'file-saver';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { TextField } from '@mui/material';
import { useFormContext } from '../../../contexts/FormContext';
import { useGlobalValidation } from '../../../hooks/useGlobalValidation';
import { useECCikev1RulesPolicy } from '../../../hooks/BusinessRules/ECCikev1RulesHook';
import { useECCikev2RulesPolicy } from '../../../hooks/BusinessRules/ECCikev2RulesHook';
import { useRNHsharedPolicyIkev2 } from '../../../hooks/BusinessRules/RNHsharedPolicyHook';
import { useRNHstandardPolicyIkev2 } from '../../../hooks/BusinessRules/RNHstandardPolicyHook';
import { useECCikev2RoutedHook } from '../../../hooks/BusinessRules/ECCikev2RoutedHook';
import { useRNHstandardRoutedikev2 } from '../../../hooks/BusinessRules/RNHstandardRoutedikev2Hook';
const PushConfig = () => {
	const [isDrawerOpen, setIsDrawerOpen] = useState(false);
	const [value, setValue] = useState('');
	const globalValidation = useGlobalValidation();
	const {
		scopeOfService,
		ikeVersion,
		SUID,
		vpnType,
		RNHtype,
		ritm
	} = useFormContext();
	
	const ECCikev1RulesPolicy = useECCikev1RulesPolicy();
	const ECCikev2RulesPolicy = useECCikev2RulesPolicy();
	const RNHSharedPolicyIkev2 = useRNHsharedPolicyIkev2();
    const RNHStandardPolicyIkev2 = useRNHstandardPolicyIkev2();
    const ECCikev2RoutedHook = useECCikev2RoutedHook();
	const RNHstandardRoutedikev2 = useRNHstandardRoutedikev2();

	const createFile = () => {
		const blob = new Blob([value], { type: 'text/plain;charset=utf-8' });
		saveAs(blob, ritm + '_' + SUID + '_' + ikeVersion + '_config.txt');
	};

	
	const PushConfigRules = () => {
		if (scopeOfService === 'ECC' && ikeVersion === 'IKEv1' && vpnType === 'Policy-Based') {
			return ECCikev1RulesPolicy;
		}
		if (scopeOfService === 'ECC' && ikeVersion === 'IKEv2' && vpnType === 'Policy-Based') {
			return ECCikev2RulesPolicy;
		}
		if (scopeOfService === 'ECC' && ikeVersion === 'IKEv1' && vpnType === 'Routed-Based') {
			return;
		}
		if (scopeOfService === 'ECC' && ikeVersion === 'IKEv2' && vpnType === 'Routed-Based') {
			return ECCikev2RoutedHook;
		}
		if (scopeOfService === 'RNH' && ikeVersion === 'IKEv1' && vpnType === 'Policy-Based' && RNHtype === "Standard Solution") {
			return;
		}
		if (scopeOfService === 'RNH' && ikeVersion === 'IKEv2' && vpnType === 'Policy-Based' && RNHtype === "Standard Solution") {
			return RNHStandardPolicyIkev2;
		}
		if (scopeOfService === 'RNH' && ikeVersion === 'IKEv1' && vpnType === 'Routed-Based' && RNHtype === "Standard Solution") {
			return;
		}
		if (scopeOfService === 'RNH' && ikeVersion === 'IKEv2' && vpnType === 'Routed-Based' && RNHtype === "Standard Solution") {
			return RNHstandardRoutedikev2;
		}
		if (scopeOfService === 'RNH' && ikeVersion === 'IKEv1' && vpnType === 'Policy-Based' && RNHtype === "Shared Solution") {
			return;
		}
		if (scopeOfService === 'RNH' && ikeVersion === 'IKEv2' && vpnType === 'Policy-Based' && RNHtype === "Shared Solution") {
			return RNHSharedPolicyIkev2;
		}
		if (scopeOfService === 'RNH' && ikeVersion === 'IKEv1' && vpnType === 'Routed-Based' && RNHtype === "Shared Solution") {
			return;
		}
		if (scopeOfService === 'RNH' && ikeVersion === 'IKEv2' && vpnType === 'Routed-Based' && RNHtype === "Shared Solution") {
			return;
		}
	};

	const onPushConfiguration = () => {
		globalValidation.validateForms(() => {
			setIsDrawerOpen(true);
			setValue(PushConfigRules());
		});
	};

	return (
		<>
			<Button
				variant="contained"
				color="secondary"
				sx={ { borderRadius: 6.25 } }
				onClick={ onPushConfiguration }
			>
				PUSH CONFIG
			</Button>
			<Drawer
				anchor="right"
				open={ isDrawerOpen }
				onClose={ () => setIsDrawerOpen(false) }
			>
				<Box role="presentation" p={ 6 } className="window-box">
					<Box className="drawer-box">
						<Box className="title-box">
							<Typography variant="h4" className="title-h4">
								Verify Configuration
							</Typography>
							<Box className="close-box">
								<IconButton onClick={ () => setIsDrawerOpen(false) }>
									<CloseIcon/>
								</IconButton>
							</Box>
						</Box>
						<Box className="div-buttons">
							<Typography variant="Body1" className="body-text">
								Please verify that the following information is correct.
							</Typography>
							<Box className="box-button">
								<Button disableElevation
								        variant="contained"
								        color="inherit"
								        onClick={ createFile }>Export Config</Button>
								<Button variant="contained" color="primary">Push Config</Button>
							</Box>
						</Box>
						<Box>
							<TextField
								id="filled-multiline-static"
								multiline
								sx={ { width: '882px', height: '100%' } }
								rows={ 80 }
								value={ value }
								onChange={ (e) => setValue(e.target.value) }
								variant="filled"
							/>
						</Box>
					</Box>
				</Box>
			</Drawer>
		</>
	);
};

export default PushConfig;
