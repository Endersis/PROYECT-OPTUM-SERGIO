import {
	Box,
	Button,
	Dialog,
	DialogActions,
	DialogContent, DialogContentText,
	DialogTitle,
	TextField
} from '@mui/material';
import * as Yup from 'yup';
import { Lock, Person } from '@mui/icons-material';
import { useFormik } from 'formik';

const validationSchema = Yup.object({
	username: Yup.string().required('This field is required'),
	password: Yup.string().required('This field is required')
});

const CredentialsModal = (props) => {
	const { onClose, onConfirm, open } = props;

	const formik = useFormik({
		initialValues: {
			username: '',
			password: ''
		},
		validationSchema,
		onSubmit(values) {
			onConfirm(values);
		}
	});

	return (
		<Dialog maxWidth="xs" open={ open } onClose={ onClose }>
			<DialogTitle>Confirm with credentials</DialogTitle>
			<DialogContent>
				<form id="credentialsForm" onSubmit={ formik.handleSubmit }>
					<DialogContentText>
						Please confirm this action by entering valid credentials
					</DialogContentText>
					<Box display="flex" alignItems="flex-end">
						<Person sx={ { color: 'action.active', mr: 1, mb: 2, my: 0.5 } }/>
						<TextField
							autoFocus
							onChange={ formik.handleChange }
							value={ formik.values.username }
							error={ Boolean(formik.errors.username) }
							helperText={ formik.errors.username }
							margin="dense"
							id="username"
							label="E-mail or Username"
							type="text"
							fullWidth
							variant="standard"
						/>
					</Box>
					<Box display="flex" alignItems="flex-end">
						<Lock sx={ { color: 'action.active', mr: 1, mb: 2, my: 0.5 } }/>
						<TextField
							autoFocus
							onChange={ formik.handleChange }
							value={ formik.values.password }
							error={ Boolean(formik.errors.password) }
							helperText={ formik.errors.password }
							margin="dense"
							id="password"
							label="Password"
							type="password"
							fullWidth
							variant="standard"
						/>
					</Box>
				</form>
			</DialogContent>
			<DialogActions>
				<Button onClick={ onClose }>Cancel</Button>
				<Button form="credentialsForm" type="submit">Accept</Button>
			</DialogActions>
		</Dialog>
	);
};

export default CredentialsModal;
