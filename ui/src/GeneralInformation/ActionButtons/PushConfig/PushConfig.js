import { Drawer, Box, Button, Typography } from '@mui/material';
import { useState } from 'react';
import './PushConfig.css';
import { saveAs } from 'file-saver';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { TextField } from '@mui/material';
import { useFormContext } from '../../../contexts/FormContext';
import { useGlobalValidation } from '../../../hooks/useGlobalValidation';

const PushConfig = () => {
	const [isDrawerOpen, setIsDrawerOpen] = useState(false);
	const [value, setValue] = useState('');
	const globalValidation = useGlobalValidation();

	const {
		scopeOfService,
		connections,
		hashrfIPSec,
		encryptionIPSec,
		outconnections,
		ikeVersion,
		costumerPrimary,
		costumerSecondary,
		optumPrimary,
		SUID,
		salifetimeIKE,
		thirdParty,
		salifetimeIPSec,
		pfsIPSec,
		psk,
		vpnType,
		RNHtype,
		dataBPN,
		BPN,
		ritm
	} = useFormContext();



	const createFile = () => {
		const blob = new Blob([value], { type: 'text/plain;charset=utf-8' });
		saveAs(blob, ritm + '_' + SUID + '_' + ikeVersion + '_config.txt');
	};

	const RulePreImplementation = () => {
		let arrayValue = [];
		let auxArray = [];
		let value = '';
		for (var i = 0; i < connections.length; i++) {
			arrayValue.push(connections[i].PartnerSourceIpPublic.trim().split('\n'));
		}
		for (i = 0; i < outconnections.length; i++) {
			arrayValue.push(outconnections[i].PartnerDestinationIpPublic.trim().split('\n'));
		}
		for (i = 0; i < arrayValue.length; i++) {
			for (var n = 0; n < arrayValue[i].length; n++) {
				auxArray.push(arrayValue[i][n]);
			}
		}
		let setSinRepetidos = new Set(auxArray);
		let arrayWO = Array.from(setSinRepetidos);
		for (i = 0; i < arrayWO.length; i++) {
			value = value + '\n  #sh run | i ' + arrayWO[i];
		}
		return value;
	};

	const ImplementationPlanRoute = () => {
		let arrayValue = [];
		let auxArray = [];
		let value = '';
		for (var i = 0; i < connections.length; i++) {
			arrayValue.push(connections[i].PartnerSourceIpPublic.trim().split('\n'));
		}
		for (i = 0; i < outconnections.length; i++) {
			arrayValue.push(outconnections[i].PartnerDestinationIpPublic.trim().split('\n'));
		}
		for (i = 0; i < arrayValue.length; i++) {
			for (let n = 0; n < arrayValue[i].length; n++) {
				auxArray.push(arrayValue[i][n]);
			}
		}
		let setSinRepetidos = new Set(auxArray);
		let arrayWO = Array.from(setSinRepetidos);
		for (i = 0; i < arrayWO.length; i++) {
			value = value + '\nip route ' + arrayWO[i] + ' 255.255.255.255 ' + optumPrimary + ' name ' + SUID;
		}
		return value;
	};

	const NoImplementationPlanRoute = () => {
		let arrayValue = [];
		let auxArray = [];
		let value = '';
		for (var i = 0; i < connections.length; i++) {
			arrayValue.push(connections[i].PartnerSourceIpPublic.trim().split('\n'));
		}
		for (i = 0; i < outconnections.length; i++) {
			arrayValue.push(outconnections[i].PartnerDestinationIpPublic.trim().split('\n'));
		}
		for (i = 0; i < arrayValue.length; i++) {
			for (var n = 0; n < arrayValue[i].length; n++) {
				auxArray.push(arrayValue[i][n]);
			}
		}
		let setSinRepetidos = new Set(auxArray);
		let arrayWO = Array.from(setSinRepetidos);
		for (i = 0; i < arrayWO.length; i++) {
			value = value + '\nno ip route ' + arrayWO[i] + ' 255.255.255.255 ' + optumPrimary + ' name ' + SUID;
		}
		return value;
	};

	const OutboundOSIpPublic = () => {
		let OSIpPublic = [];
		let PDIpPublic = [];
		let value = '';
		for (var i = 0; i < outconnections.length; i++) {
			OSIpPublic[i] = outconnections[i].OptumSourceIpPublic.trim().split('\n');
			PDIpPublic[i] = outconnections[i].PartnerDestinationIpPublic.trim().split('\n');
		}
		for (i = 0; i < outconnections.length; i++) {
			for (var n = 0; n < OSIpPublic[i].length; n++) {
				for (var z = 0; z < PDIpPublic[i].length; z++) {
					value = value + '\n  permit ip host ' + OSIpPublic[i][n] + ' host ' + PDIpPublic[i][z];
				}
			}
		}
		return value;
	};

	const IntboundODIpPublic = () => {
		let ODIpPublic = [];
		let PSIpPublic = [];
		let value = '';
		for (var i = 0; i < connections.length; i++) {
			ODIpPublic[i] = connections[i].OptumDestinationIpPublic.trim().split('\n');
			PSIpPublic[i] = connections[i].PartnerSourceIpPublic.trim().split('\n');
		}
		for (i = 0; i < connections.length; i++) {
			for (var n = 0; n < ODIpPublic[i].length; n++) {
				for (var z = 0; z < PSIpPublic[i].length; z++) {
					value = value + '\n  permit ip host ' + ODIpPublic[i][n] + ' host ' + PSIpPublic[i][z];
				}
			}
		}
		return value;

	};

	const ECCikev1RulesPolicy = () => {
		return (
			'************************************\n' +
			'-Pre-implementation test plan-\n' +
			'************************************\n\n' +
			'+Verify that there is not a current configuration for that peer IP.' +
			((costumerSecondary === '') ?
				'\n  #show crypto ipsec sa peer ' + costumerPrimary :
				'\n  #show crypto ipsec sa peer ' + costumerPrimary + '\n  #show crypto ipsec sa peer ' + costumerSecondary) +
			((costumerSecondary === '') ?
				'\n  #sh crypto isakmp sa | i ' + costumerPrimary :
				'\n  #sh crypto isakmp sa | i ' + costumerPrimary + '\n  #sh crypto isakmp sa | i ' + costumerSecondary) +
			'\n  #sh run | i ' + SUID +
			((costumerSecondary === '') ?
				'\n  #sh run | i ' + costumerPrimary :
				'\n  #sh run | i ' + costumerPrimary + '\n  #sh run | i ' + costumerSecondary) +
			RulePreImplementation() +
			'\n+Save current configuration\n' +
			'  #terminal length 0\n' +
			'  #sh run\n' +
			'+See what is the next available cryptomap number\n' +
			'  #sh run | i crypto map aevpn\n' +
			'+How this change was tested prior to implementing?\n' +
			'  There are other VPN tunnels for ' + thirdParty + ' that follows the same configuration.\n' +
			'  I am using them as a template, modifying and adding new values\n!\n' +
			'\n************************************\n' +
			'-Implementation Plan-\n' +
			'************************************\n\n' +
			'PSK: ' + psk + '\n' +
			'\nconf t\n!' +
			((costumerSecondary === '') ?
				'\ncrypto isakmp key ' + psk + ' address ' + costumerPrimary :
				'\ncrypto isakmp key ' + psk + ' address ' + costumerPrimary + '\ncrypto isakmp key ' + psk + ' address ' + costumerSecondary) +
			'\nexit\n!\nip access-list extended ' + SUID +
			IntboundODIpPublic() +
			OutboundOSIpPublic() +
			'\nexit\n!\ncrypto map aevpn XXX ipsec-isakmp' +
			'\n description ' + SUID +
			((costumerSecondary === '') ?
				'\n set peer ' + costumerPrimary :
				'\n set peer ' + costumerPrimary + '\n set peer ' + costumerSecondary) +
			'\n set transform-set ' + encryptionIPSec.replace(/[-]/g, '').toLowerCase() + '-'
			+ hashrfIPSec.replace(/[-]/g, '').toLowerCase() +
			'\n match address ' + SUID +
			'\nexit\n!' +
			ImplementationPlanRoute() +
			'\n!\nend\nwr mem\n\n' +
			'************************************\n' +
			'-Validation Plan-\n' +
			'************************************\n' +
			'\nVerify phase 1 and phase 2 are up:' +
			((costumerSecondary === '') ?
				'\n  #sh crypto ipsec sa peer ' + costumerPrimary :
				'\n  #sh crypto ipsec sa peer ' + costumerPrimary + '\n  #sh crypto ipsec sa peer ' + costumerSecondary) +
			((costumerSecondary === '') ?
				'\n  #sh crypto isakmp sa | i ' + costumerPrimary :
				'\n  #sh crypto isakmp sa | i ' + costumerPrimary + '\n  #sh crypto isakmp sa | i ' + costumerSecondary) +
			'\n\nVerify that configuration was deployed to the device:' +
			'\n  #sh run | i ' + SUID +
			((costumerSecondary === '') ?
				'\n  #sh run | i ' + costumerPrimary :
				'\n  #sh run | i ' + costumerPrimary + '\n  #sh run | i ' + costumerSecondary) +
			RulePreImplementation() +
			'\n\n************************************\n' +
			'*Rollback Plan*\n' +
			'************************************\n' +
			'\n\nconf t\n!' +
			'\nno crypto isakmp key ' + psk + ' address ' + costumerPrimary +
			'\nno ip access-list extended ' + SUID +
			'\nno crypto map aevpn XXX ipsec-isakmp' +
			NoImplementationPlanRoute() +
			'\n!\nend\nwr mem\n\n' +
			'---------------------------------------\n' +
			'-Rollback Validation-\n' +
			'---------------------------------------\n\n' +
			'Verify that configuration was deleted from the device:' +
			'\n  #sh run | i ' + SUID +
			'\n  #sh run | sec crypto map aevpn XXX ipsec-isakmp' +
			((costumerSecondary === '') ?
				'\n  #sh run | i ' + costumerPrimary :
				'\n  #sh run | i ' + costumerPrimary + '\n  #sh run | i ' + costumerSecondary) +
			RulePreImplementation() +
			'\n\n*Results should be the same as Pre-implementation'
		);
	};

	const ECCikev2RulesPolicy = () => {
		return (
			'************************************\n' +
			'-Pre-implementation test plan-\n' +
			'************************************\n' +
			'+Verify that there is not a current configuration for that peer IP.' +
			((costumerSecondary === '') ?
				'\n  #show crypto ipsec sa peer ' + costumerPrimary :
				'\n  #show crypto ipsec sa peer ' + costumerPrimary + '\n  #show crypto ipsec sa peer ' + costumerSecondary) +
			((costumerSecondary === '') ?
				'\n  #sh crypto ikev2 sa | i ' + costumerPrimary :
				'\n  #sh crypto ikev2 sa | i ' + costumerPrimary + '\n  #sh crypto ikev2 sa | i ' + costumerSecondary) +
			'\n  #sh run | i ' + SUID +
			'\n  #sh run | sec crypto ikev2 keyring ' + SUID +
			'\n  #sh run | sec crypto ikev2 profile ' + SUID +
			'\n  #sh run | sec ip access-list extended ' + SUID +
			((costumerSecondary === '') ?
				'\n  #sh run | i ' + costumerPrimary :
				'\n  #sh run | i ' + costumerPrimary + '\n  #sh run | i ' + costumerSecondary) +
			RulePreImplementation() +
			'\n+Save current configuration\n' +
			'  #terminal length 0\n' +
			'  #sh run\n' +
			'+See what is the next available cryptomap number\n' +
			'  #sh run | i crypto map aevpn\n' +
			'+How this change was tested prior to implementing?\n' +
			'  There are other VPN tunnels for ' + thirdParty + ' that follows the same configuration.\n' +
			'  I am using them as a template, modifying and adding new values\n!\n' +
			'************************************\n' +
			'-Implementation Plan-\n' +
			'************************************\n' +
			'PSK: ' + psk + '\n' +
			'\nconf t\n!' +
			'\ncrypto ikev2 keyring ' + SUID +
			((costumerSecondary === '') ? (
				'\n  peer ' + SUID +
				'\n    description ' + SUID +
				'\n    address ' + costumerPrimary +
				'\n    pre-shared-key local ' + psk +
				'\n    pre-shared-key remote ' + psk +
				'\n  exit') : (
				'\n  peer ' + SUID +
				'\n    description ' + SUID +
				'\n    address ' + costumerPrimary +
				'\n    pre-shared-key local ' + psk +
				'\n    pre-shared-key remote ' + psk +
				'\n  !' +
				'\n  peer ' + SUID + '_secondary' +
				'\n    description ' + SUID + '_secondary' +
				'\n    address ' + costumerSecondary +
				'\n    pre-shared-key local ' + psk +
				'\n    pre-shared-key remote ' + psk +
				'\n  exit'
			)) +
			'\nexit\n!' +
			'\ncrypto ikev2 profile ' + SUID +
			'\n  description ' + SUID +
			((costumerSecondary === '') ?
				'\n  match identity remote address ' + costumerPrimary + ' 255.255.255.255' :
				'\n  match identity remote address ' + costumerPrimary + ' 255.255.255.255' +
				'\n  match identity remote address ' + costumerSecondary + ' 255.255.255.255') +
			'\n  authentication local pre-share' +
			'\n  authentication remote pre-share' +
			'\n  keyring local ' + SUID +
			'\n  lifetime ' + salifetimeIKE.replace(/["sec"]/g, '').trim() +
			'\nexit\n!' +
			'\nip access-list extended ' + SUID +
			IntboundODIpPublic() +
			OutboundOSIpPublic() +
			'\nexit\n!' +
			'\ncrypto map aevpn XXX ipsec-isakmp' +
			'\n  description ' + SUID +
			((costumerSecondary === '') ?
				'\n  set peer ' + costumerPrimary :
				'\n  set peer ' + costumerPrimary + '\n  set peer ' + costumerSecondary) +
			'\n  set transform-set ' + encryptionIPSec.replace(/[-]/g, '').toLowerCase() + '-'
			+ hashrfIPSec.replace(/[-]/g, '').toLowerCase() +
			'\n  set security-association lifetime seconds ' + salifetimeIPSec.replace(/["sec"]/g, '').trim() +
			'\n  set ikev2-profile ' + SUID +
			((pfsIPSec === 'Disabled' || pfsIPSec === '') ? '' :
				'\n  pfs ' + pfsIPSec.replace(/["DH"]/g, '').trim().toLowerCase()) +
			'\n  match address ' + SUID +
			'\nexit\n!' +
			ImplementationPlanRoute() +
			'\n!\nend\nwr mem\n\n' +
			'************************************\n' +
			'-Validation Plan-\n' +
			'************************************\n' +
			'Verify phase 1 and phase 2 are up:' +
			((costumerSecondary === '') ?
				'\n  #sh crypto ikev2 sa | i ' + costumerPrimary :
				'\n  #sh crypto ikev2 sa | i ' + costumerPrimary + '\n  #sh crypto ikev2 sa | i ' + costumerSecondary) +
			((costumerSecondary === '') ?
				'\n  #sh crypto ipsec sa peer ' + costumerPrimary :
				'\n  #sh crypto ipsec sa peer ' + costumerPrimary + '\n  #sh crypto ipsec sa peer ' + costumerSecondary) +
			'\n\nVerify that configuration was deployed to the device:' +
			'\n  #sh run | i ' + SUID +
			'\n  #sh run | sec crypto ikev2 keyring ' + SUID +
			'\n  #sh run | sec crypto ikev2 profile ' + SUID +
			'\n  #sh run | sec ip access-list extended ' + SUID +
			((costumerSecondary === '') ?
				'\n  #sh run | i ' + costumerPrimary :
				'\n  #sh run | i ' + costumerPrimary + '\n  #sh run | i ' + costumerSecondary) +
			RulePreImplementation() +
			'\n\n************************************\n' +
			'*Rollback Plan*\n' +
			'************************************\n' +
			'\nconf t' +
			'\n!' +
			'\nno ip access-list extended ' + SUID +
			'\nno crypto map aevpn XXX ipsec-isakmp ' +
			'\nno crypto ikev2 keyring ' + SUID +
			'\nno crypto ikev2 profile ' + SUID +
			NoImplementationPlanRoute() +
			'\n!\nend\nwr mem\n\n' +
			'----------------------------------------\n' +
			'-Rollback Validation-\n' +
			'----------------------------------------' +
			'\n\nVerify that configuration was deleted from the device:' +
			'\n  #sh run | i ' + SUID +
			'\n  #sh run | sec crypto ikev2 keyring ' + SUID +
			'\n  #sh run | sec crypto ikev2 profile ' + SUID +
			'\n  #sh run | sec ip access-list extended ' + SUID +
			'\n  #sh run | sec crypto map aevpn XXX ipsec-isakmp' +
			((costumerSecondary === '') ?
				'\n  #sh run | i ' + costumerPrimary :
				'\n  #sh run | i ' + costumerPrimary + '\n  #sh run | i ' + costumerSecondary) +
			RulePreImplementation() +
			'\n\n*Results should be the same as Pre-implementation'
		);
	};
    
    const RNHsharedPolicyIkev2 = () => {
		return (
			'************************************\n' +
			'-Pre-implementation test plan-\n' +
			'************************************\n' +
			'+Verify that there is not a current configuration for that peer IP.' +
			((costumerSecondary === '') ?
				'\n  #show crypto ipsec sa peer ' + costumerPrimary :
				'\n  #show crypto ipsec sa peer ' + costumerPrimary + '\n  #show crypto ipsec sa peer ' + costumerSecondary) +
			((costumerSecondary === '') ?
				'\n  #sh crypto ikev2 sa | i ' + costumerPrimary :
				'\n  #sh crypto ikev2 sa | i ' + costumerPrimary + '\n  #sh crypto ikev2 sa | i ' + costumerSecondary) +
			'\n  #sh run | i ' + dataBPN[BPN][2]+'_'+ SUID +
			'\n  #sh run | sec crypto ikev2 keyring '+ dataBPN[BPN][2] + '_' + SUID +
			'\n  #sh run | sec crypto ikev2 profile '+ dataBPN[BPN][2] + '_' + SUID +
			'\n  #sh run | sec ip access-list extended '+ dataBPN[BPN][2] + '_' + SUID +
			((costumerSecondary === '') ?
				'\n  #sh run | i ' + costumerPrimary :
				'\n  #sh run | i ' + costumerPrimary + '\n  #sh run | i ' + costumerSecondary) +
			RulePreImplementation() +
			'\n+Save current configuration\n' +
			'  #terminal length 0\n' +
			'  #sh run\n' +
			'+See what is the next available cryptomap number\n' +
			'  #sh run | i crypto map aeshared\n' +
			'+How this change was tested prior to implementing?\n' +
			'  There are other VPN tunnels for ' + BPN + ' that follows the same configuration.\n' +
			'  I am using them as a template, modifying and adding new values\n!\n' +
			'************************************\n' +
			'-Implementation Plan-\n' +
			'************************************\n' +
			'PSK: ' + psk + '\n' +
			'\nconf t\n!' +
			'\ncrypto ikev2 keyring ' + dataBPN[BPN][2] + '_' + SUID +
			((costumerSecondary === '') ? (
				'\n  peer ' + dataBPN[BPN][2] + '_' + SUID +
				'\n    description ' + dataBPN[BPN][2] + '_' + SUID +
				'\n    address ' + costumerPrimary +
				'\n    pre-shared-key local ' + psk +
				'\n    pre-shared-key remote ' + psk +
				'\n  exit') : (
				'\n  peer ' + dataBPN[BPN][2] + '_' + SUID +
				'\n    description ' + dataBPN[BPN][2] + '_' + SUID +
				'\n    address ' + costumerPrimary +
				'\n    pre-shared-key local ' + psk +
				'\n    pre-shared-key remote ' + psk +
				'\n  !' +
				'\n  peer ' + dataBPN[BPN][2] + '_' + SUID + '_secondary' +
				'\n    description ' + dataBPN[BPN][2] + '_' + SUID + '_secondary' +
				'\n    address ' + costumerSecondary +
				'\n    pre-shared-key local ' + psk +
				'\n    pre-shared-key remote ' + psk +
				'\n  exit'
			)) +
			'\nexit\n!' +
			'\ncrypto ikev2 profile ' + dataBPN[BPN][2] + '_' + SUID +
			'\n  description ' + dataBPN[BPN][2] + '_' + SUID +
			'\n  match fvrf ae_shared_vpn'+
			((costumerSecondary === '') ?
				'\n  match identity remote address ' + costumerPrimary + ' 255.255.255.255' :
				'\n  match identity remote address ' + costumerPrimary + ' 255.255.255.255' +
				'\n  match identity remote address ' + costumerSecondary + ' 255.255.255.255') +
			'\n  authentication local pre-share' +
			'\n  authentication remote pre-share' +
			'\n  keyring local ' + dataBPN[BPN][2] + '_' + SUID +
			'\n  lifetime ' + salifetimeIKE.replace(/["sec"]/g, '').trim() +
			'\n  ivrf ae_shared_vpn'+
			'\nexit\n!' +
			'\nip access-list extended ' + dataBPN[BPN][2] + '_' + SUID +
			IntboundODIpPublic() +
			OutboundOSIpPublic() +
			'\nexit\n!' +
			'\ncrypto map aevpn XXX ipsec-isakmp' +
			'\n  description ' + dataBPN[BPN][2] + '_' + SUID +
			((costumerSecondary === '') ?
				'\n  set peer ' + costumerPrimary :
				'\n  set peer ' + costumerPrimary + '\n  set peer ' + costumerSecondary) +
			'\n  set transform-set ' + encryptionIPSec.replace(/[-]/g, '').toLowerCase() + '-'
			+ hashrfIPSec.replace(/[-]/g, '').toLowerCase() +
			'\n  set security-association lifetime seconds ' + salifetimeIPSec.replace(/["sec"]/g, '').trim() +
			'\n  set ikev2-profile ' + dataBPN[BPN][2] + '_' + SUID +
			((pfsIPSec === 'Disabled' || pfsIPSec === '') ? '' :
				'\n  pfs ' + pfsIPSec.replace(/["DH"]/g, '').trim().toLowerCase()) +
			'\n  match address ' + dataBPN[BPN][2] + '_' + SUID +
			'\nexit\n!' +
			'\nend\nwr mem\n\n' +
			'************************************\n' +
			'-Validation Plan-\n' +
			'************************************\n' +
			'Verify phase 1 and phase 2 are up:' +
			((costumerSecondary === '') ?
				'\n  #sh crypto ikev2 sa | i ' + costumerPrimary :
				'\n  #sh crypto ikev2 sa | i ' + costumerPrimary + '\n  #sh crypto ikev2 sa | i ' + costumerSecondary) +
			((costumerSecondary === '') ?
				'\n  #sh crypto ipsec sa peer ' + costumerPrimary :
				'\n  #sh crypto ipsec sa peer ' + costumerPrimary + '\n  #sh crypto ipsec sa peer ' + costumerSecondary) +
			'\n\nVerify that configuration was deployed to the device:' +
			'\n  #sh run | i ' + dataBPN[BPN][2] + '_' + SUID +
			'\n  #sh run | sec crypto ikev2 keyring ' + dataBPN[BPN][2] + '_' + SUID +
			'\n  #sh run | sec crypto ikev2 profile ' + dataBPN[BPN][2] + '_' + SUID +
			'\n  #sh run | sec ip access-list extended ' + dataBPN[BPN][2] + '_' + SUID +
			((costumerSecondary === '') ?
				'\n  #sh run | i ' + costumerPrimary :
				'\n  #sh run | i ' + costumerPrimary + '\n  #sh run | i ' + costumerSecondary) +
			RulePreImplementation() +
			'\n\n************************************\n' +
			'*Rollback Plan*\n' +
			'************************************\n' +
			'\nconf t' +
			'\n!' +
			'\nno ip access-list extended ' + dataBPN[BPN][2] + '_' + SUID +
			'\nno crypto map aeshared XXX ipsec-isakmp ' +
			'\nno crypto ikev2 keyring ' + dataBPN[BPN][2] + '_' + SUID +
			'\nno crypto ikev2 profile ' + dataBPN[BPN][2] + '_' + SUID +
			'\n!\nend\nwr mem\n\n' +
			'----------------------------------------\n' +
			'-Rollback Validation-\n' +
			'----------------------------------------' +
			'\n\nVerify that configuration was deleted from the device:' +
			'\n  #sh run | i ' + dataBPN[BPN][2] + '_' + SUID +
			'\n  #sh run | sec crypto ikev2 keyring ' + dataBPN[BPN][2] + '_' + SUID +
			'\n  #sh run | sec crypto ikev2 profile ' + dataBPN[BPN][2] + '_' + SUID +
			'\n  #sh run | sec ip access-list extended ' + dataBPN[BPN][2] + '_' + SUID +
			'\n  #sh run | sec crypto map aeshared XXX ipsec-isakmp' +
			((costumerSecondary === '') ?
				'\n  #sh run | i ' + costumerPrimary :
				'\n  #sh run | i ' + costumerPrimary + '\n  #sh run | i ' + costumerSecondary) +
			RulePreImplementation() +
			'\n\n*Results should be the same as Pre-implementation'
		);
	};

	const PushConfigRules = () => {
		if (scopeOfService === 'ECC' && ikeVersion === 'IKEv1' && vpnType === 'Policy-Based') {
			return ECCikev1RulesPolicy();
		}
		if (scopeOfService === 'ECC' && ikeVersion === 'IKEv2' && vpnType === 'Policy-Based') {
			return ECCikev2RulesPolicy();
		}
		if (scopeOfService === 'ECC' && ikeVersion === 'IKEv1' && vpnType === 'Route-Based') {
			return;
		}
		if (scopeOfService === 'ECC' && ikeVersion === 'IKEv2' && vpnType === 'Route-Based') {
			return;
		}
		if (scopeOfService === 'RNH' && ikeVersion === 'IKEv1' && vpnType === 'Policy-Based' && RNHtype === "Standard Solution") {
			return;
		}
		if (scopeOfService === 'RNH' && ikeVersion === 'IKEv2' && vpnType === 'Policy-Based' && RNHtype === "Standard Solution") {
			return;
		}
		if (scopeOfService === 'RNH' && ikeVersion === 'IKEv1' && vpnType === 'Route-Based' && RNHtype === "Standard Solution") {
			return;
		}
		if (scopeOfService === 'RNH' && ikeVersion === 'IKEv2' && vpnType === 'Route-Based' && RNHtype === "Standard Solution") {
			return;
		}
		if (scopeOfService === 'RNH' && ikeVersion === 'IKEv1' && vpnType === 'Policy-Based' && RNHtype === "Shared Solution") {
			return;
		}
		if (scopeOfService === 'RNH' && ikeVersion === 'IKEv2' && vpnType === 'Policy-Based' && RNHtype === "Shared Solution") {
			return RNHsharedPolicyIkev2();
		}
		if (scopeOfService === 'RNH' && ikeVersion === 'IKEv1' && vpnType === 'Route-Based' && RNHtype === "Shared Solution") {
			return;
		}
		if (scopeOfService === 'RNH' && ikeVersion === 'IKEv2' && vpnType === 'Route-Based' && RNHtype === "Shared Solution") {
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
