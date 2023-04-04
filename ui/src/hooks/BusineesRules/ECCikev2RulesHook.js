import { useRulePreImplementation } from '../PushConfigHooks';
import { useImplementationPlanRoute } from '../PushConfigHooks';
import { useNoImplementationPlanRoute } from '../PushConfigHooks';
import { useOutboundOSIpPublic } from '../PushConfigHooks';
import { useIntboundODIpPublic } from '../PushConfigHooks';
import { useFormContext } from '../../contexts/FormContext';



export const useECCikev2RulesPolicy = () => {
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
    
    const RulePreImplementation = useRulePreImplementation(connections,outconnections);
    const ImplementationPlanRoute = useImplementationPlanRoute(connections, outconnections, optumPrimary, SUID);
    const NoImplementationPlanRoute = useNoImplementationPlanRoute(connections,outconnections,optumPrimary,SUID);
    const OutboundOSIpPublic = useOutboundOSIpPublic(outconnections);
    const IntboundODIpPublic = useIntboundODIpPublic(connections);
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
        RulePreImplementation +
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
        IntboundODIpPublic +
        OutboundOSIpPublic +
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
        ImplementationPlanRoute +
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
        RulePreImplementation  +
        '\n\n************************************\n' +
        '*Rollback Plan*\n' +
        '************************************\n' +
        '\nconf t' +
        '\n!' +
        '\nno ip access-list extended ' + SUID +
        '\nno crypto map aevpn XXX ipsec-isakmp ' +
        '\nno crypto ikev2 keyring ' + SUID +
        '\nno crypto ikev2 profile ' + SUID +
        NoImplementationPlanRoute +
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
        RulePreImplementation +
        '\n\n*Results should be the same as Pre-implementation'
    );
};