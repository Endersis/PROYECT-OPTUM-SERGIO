import {
	Alert,
	Box,
	Button,
	FormControl, FormHelperText,
	InputLabel,
	MenuItem,
	Select,
	Stack,
	TextField,
	Typography
} from '@mui/material';
import { useState } from 'react';
import { lightGreen } from '@mui/material/colors';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import env from 'react-dotenv';
import axios from 'axios';
import CredentialsModal from '../CredentialsModal/CredentialsModal';

const MESSAGES = {
	EMPTY: 'There is no output available until you submit your form data.',
	SENDING: 'Looking for peer ip address  ...',
	SUCCESS: 'The operation has been completed, please check the output below.',
	ERROR: 'Ups! There was an error while looking for vpn configuration.',
	ERROR_FORM: 'Please fill out any of the following fields: Peer ip address or SUID.',
};

const validationSchema = Yup.object({
	dataCenter: Yup.string().required('This field is required'),
	peerIpAddress: Yup.string().matches(/^\b(?:(?:2(?:[0-4][0-9]|5[0-5])|[0-1]?[0-9]?[0-9])\.){3}(?:2([0-4][0-9]|5[0-5])|[0-1]?[0-9]?[0-9])\b$/gi, 'The format is invalid. Please use the following format: 255.255.255.255'),
	suid: Yup.string()
});

const VpnConfigurationFinder = () => {
	const [loading, setLoading] = useState(false);
	const [message, setMessage] = useState(MESSAGES.EMPTY);
	const [operationComplete, setOperationComplete] = useState(false);
	const [operationStatus, setOperationStatus] = useState('success');
	const [output, setOutput] = useState('');
	const [showDialog, setShowDialog] = useState(false);

	const formik = useFormik({
		initialValues: {
			dataCenter: '',
			peerIpAddress: '',
			suid: ''
		},
		validationSchema,
		onSubmit(values) {
			if (!values.peerIpAddress && !values.suid) {
				setOperationStatus('error');
				setMessage(MESSAGES.ERROR_FORM);
				return;
			}
			setShowDialog(true);
		}
	});

	const sendCommands = (credentials) => {
		const payload = {
			...credentials,
			...formik.values
		}
		setLoading(true);
		setMessage(MESSAGES.SENDING);
		setShowDialog(false);
		axios.post(`${env.SERVER_URL}/findVpnConfiguration`, payload)
			.then((response) => {
			if (response.status) {
				setMessage(MESSAGES.SUCCESS);
				setOperationStatus('success');
				setOutput(response.data.result);
			}
		}).catch((error) => {
			console.error(error);
			setMessage(`${MESSAGES.ERROR} Error: ${error.message}`);
			setOperationStatus('error');
			setOutput('');
		}).finally(() => {
			setLoading(false);
			setOperationComplete(true);
		});
	};


	return (
		<>
			<form onSubmit={formik.handleSubmit}>
				<Stack style={{ height: 'calc(100vh - 150px)' }} spacing={6} px={12} py={6}>
					<Box display="flex" justifyContent="space-between" alignItems="center">
						<Typography variant="h5" fontWeight="bold" color="secondary">VPN Configuration Finder</Typography>
						<Box display="flex" gap={5}>
							<Button disabled={!(!loading && output)}
							        download="output.txt"
							        href={`data:text/plain;charset=utf-8,${encodeURIComponent(output)}`}
							        component="a"
							        variant="text"
							        size="large"
							        color="secondary">Exports results as TXT</Button>
							<Button type="submit"
							        variant="contained"
							        size="large"
							        disabled={loading}
							        sx={{ borderRadius: 25 }}
							        color="secondary">
								Submit
							</Button>
						</Box>
					</Box>
					{!loading && !operationComplete && operationStatus === 'success' &&  <Alert severity="info">{message}</Alert>}
					{loading && <Alert severity="warning">{message}</Alert>}
					{!loading && operationComplete && operationStatus === 'success' && <Alert sx={{ bgcolor: lightGreen['50'] }} color="success">{message}</Alert>}
					{!loading && operationStatus === 'error' && <Alert severity={operationStatus}>{message}</Alert>}
					<Stack direction="row" spacing={12} style={{ height: '100%', overflowY: 'hidden' }}>
						<Stack spacing={6} width="50%">
							<FormControl variant="standard" fullWidth>
								<InputLabel id="data-center-label">Data Center</InputLabel>
								<Select
									labelId="data-center-label"
									id="dataCenter"
									onChange={(e) => formik.setFieldValue('dataCenter', e.target.value)}
									value={formik.values.dataCenter}
									error={Boolean(formik.errors.dataCenter)}
									disabled={loading}
									variant="standard"
									label="Data Center">
									<MenuItem value="ELR">ELR</MenuItem>
									<MenuItem value="CTC">CTC</MenuItem>
									<MenuItem value="PLY">PLY</MenuItem>
									<MenuItem value="NJ777">NJ777</MenuItem>
									<MenuItem value="GA777">GA777</MenuItem>
									<MenuItem value="TX777">TX777</MenuItem>
									<MenuItem value="CA777">CA777</MenuItem>
								</Select>
								<FormHelperText error>{formik.errors.dataCenter}</FormHelperText>
							</FormControl>
							<TextField id="peerIpAddress"
							           label="Peer IP Address"
							           variant="standard"
							           onChange={formik.handleChange}
							           value={formik.values.peerIpAddress}
							           error={Boolean(formik.errors.peerIpAddress)}
							           disabled={loading || !!formik.values.suid}
							           helperText={formik.errors.peerIpAddress}
							           fullWidth />
							<TextField id="suid"
							           label="SUID"
							           variant="standard"
							           onChange={formik.handleChange}
							           value={formik.values.suid}
							           error={Boolean(formik.errors.suid)}
							           disabled={loading || !!formik.values.peerIpAddress}
							           helperText={formik.errors.suid}
							           fullWidth />
						</Stack>
						<Stack width="50%" style={{ overflowY: 'auto' }}>
							<TextField id="output"
							           label="Output"
							           multiline
							           minRows={8}
							           onChange={(e) => setOutput(e.target.value)}
							           value={output}
							           disabled={loading || !operationComplete}
							           fullWidth
							           variant="filled" />
						</Stack>
					</Stack>
				</Stack>
			</form>
			<CredentialsModal open={showDialog}
			                  onClose={() => setShowDialog(false)}
			                  onConfirm={sendCommands}/>
		</>
	);
};

export default VpnConfigurationFinder;
