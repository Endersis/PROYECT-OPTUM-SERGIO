import { createContext, useContext, useState } from 'react';

const FormikContext = createContext();

export function useFormikContext() {
	return useContext(FormikContext);
}

export const FormikProvider = ({ children }) => {
	const [generalInfoFormik, setGeneralInfoFormik] = useState();
	const [vpnProfileFormik, setVpnProfileFormik] = useState();
	const [ikeFormik, setIkeFormik] = useState();
	const [ipSecFormik, setIpSecFormik] = useState();
	const [errorsFlag, setErrorsFlag] = useState(false);

	const values = {
		generalInfoFormik, setGeneralInfoFormik,
		vpnProfileFormik, setVpnProfileFormik,
		ikeFormik, setIkeFormik,
		ipSecFormik, setIpSecFormik,
		errorsFlag, setErrorsFlag
	};

	return (
		<FormikContext.Provider value={values}>
			{children}
		</FormikContext.Provider>
	);
}
