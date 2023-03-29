import { useFormikContext } from '../contexts/FormikContext';

export const useGlobalValidation = () => {
	const {
		generalInfoFormik,
		vpnProfileFormik,
		ikeFormik,
		ipSecFormik,
		setErrorsFlag
	} = useFormikContext();

	const validateForms = (onSuccess, onError) => {
		const validationPromises = [
			generalInfoFormik.validateForm(),
			vpnProfileFormik.validateForm(),
			ikeFormik.validateForm(),
			ipSecFormik.validateForm()
		];
		setErrorsFlag(false);
		Promise.allSettled(validationPromises).then((results) => {
			const validForms = results.reduce((acc, form) => {
				return acc + +(Object.keys(form.value).length === 0);
			}, 0);
			if (validForms === 4) {
				onSuccess();

			} else {
				if (typeof onError === 'function') {
					onError(results);
				}
				setErrorsFlag(true);
			}
		});
	};

	return {
		validateForms
	};
};
