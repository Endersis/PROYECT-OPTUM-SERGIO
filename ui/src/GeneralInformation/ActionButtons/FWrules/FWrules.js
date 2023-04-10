import { Drawer, Box, Button, Typography } from '@mui/material';
import { useState } from 'react';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import './FWrules.css';
import { TextField } from '@mui/material';
import { saveAs } from 'file-saver';
import { useFormContext } from '../../../contexts/FormContext';
import { useGlobalValidation } from '../../../hooks/useGlobalValidation';
import { FWrulesTextField } from '../../../hooks/BusineesRules/FWrulesTexFieldHooks'

const FirewallRules = () => {
	const [isDrawerOpen, setIsDrawerOpen] = useState(false);
	const [value, setValue] = useState('');
	const globalValidation = useGlobalValidation();

	const { ritm,SUID,scopeOfService } = useFormContext();

	const createFile = () => {
		const blob = new Blob([value], { type: 'text/plain;charset=utf-8' });
		saveAs(blob, ritm + SUID + '.txt');
	};

	const onGenerateFWRules = () => {
		globalValidation.validateForms(() => {
			setIsDrawerOpen(true);
			setValue(FWrulesTextField);
		});
	}

	return (
		<>
			<Button
				color="inherit"
				sx={ { borderRadius: 6.25 } }
				disabled={scopeOfService==="ECC"?false:true}
				onClick={ onGenerateFWRules }
			>
				GENERATE FW RULES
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
								Verify FW Rules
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
								<Button
									variant="contained"
									color="primary"
									onClick={ createFile }
								>
									EXPORT CONFIG
								</Button>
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

export default FirewallRules;
