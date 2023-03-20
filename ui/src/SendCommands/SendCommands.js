import { Alert, Box, Button, TextField, Typography } from '@mui/material';
import { Stack } from '@mui/system';

const styles = {
	outputContainer: {
		height: '100%',
		overflowY: 'auto'
	},
	mainContainer: {
		height: 'calc(100vh - 150px)'
	}
};

const SendCommands = () => {
	return (
		<Stack style={styles.mainContainer} spacing={6} px={12} py={6}>
			<Box display="flex" justifyContent="space-between" alignItems="center">
				<Typography variant="h5" fontWeight="bold" color="secondary">Send commands to multiple devices</Typography>
				<Box display="flex" gap={5}>
					<Button variant="text" size="large" color="secondary" disabled>Exports results as TXT</Button>
					<Button variant="contained" size="large" sx={{ borderRadius: 25 }} color="secondary">Submit</Button>
				</Box>
			</Box>
			<Alert severity="info">There is no output available until you submit your form data.</Alert>
			<Stack direction="row" spacing={12}>
				<Stack direction="row" spacing={6} width="50%">
					<TextField label="Device(s) *" variant="standard" fullWidth />
					<Button variant="contained" size="medium" disableElevation color="inherit"
					        sx={{ bgcolor: 'secondary.shades.4p', color: 'black', width: '250px' }}>Import from TXT</Button>
				</Stack>
				<Stack direction="row" width="50%">
					<TextField label="Command(s) *" variant="standard" fullWidth />
				</Stack>
			</Stack>
			<Box style={styles.outputContainer}>
				<TextField
					id="filled-multiline-flexible"
					label="Output"
					multiline
					minRows={8}
					fullWidth
					variant="filled"
				/>
			</Box>
		</Stack>
	);
};

export default SendCommands;
