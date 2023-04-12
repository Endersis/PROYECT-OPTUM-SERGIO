import { useRulePreImplementation } from '../PushConfigHooks';
import { useOutboundOSIpPublic } from '../PushConfigHooks';
import { useIntboundODIpPublic } from '../PushConfigHooks';
import { useFormContext } from '../../contexts/FormContext';


export const useRNHstandardPolicyIkev2 = () => {
   
    const {
        connections,
        hashrfIPSec,
        encryptionIPSec,
        outconnections,
        costumerPrimary,
        costumerSecondary,
        SUID,
        salifetimeIKE,
        salifetimeIPSec,
        pfsIPSec,
        psk,
        dataBPN,
        BPN,
      
    } = useFormContext();
    const standardSolutionVRF = dataBPN[BPN]?.[2];
    const rulePreImplementation = useRulePreImplementation(connections,outconnections);
    const outboundOSIpPublic = useOutboundOSIpPublic(outconnections);
    const intboundODIpPublic = useIntboundODIpPublic(connections);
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
        '\n  #sh run | i ' + standardSolutionVRF +'_'+ SUID +
        '\n  #sh run | sec crypto ikev2 keyring '+ standardSolutionVRF + '_' + SUID +
        '\n  #sh run | sec crypto ikev2 profile '+ standardSolutionVRF + '_' + SUID +
        '\n  #sh run | sec ip access-list extended '+ standardSolutionVRF + '_' + SUID +
        ((costumerSecondary === '') ?
            '\n  #sh run | i ' + costumerPrimary :
            '\n  #sh run | i ' + costumerPrimary + '\n  #sh run | i ' + costumerSecondary) +
        rulePreImplementation +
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
        '\ncrypto ikev2 keyring ' + standardSolutionVRF + '_' + SUID +
        ((costumerSecondary === '') ? (
            '\n  peer ' + standardSolutionVRF + '_' + SUID +
            '\n    description ' + standardSolutionVRF + '_' + SUID +
            '\n    address ' + costumerPrimary +
            '\n    pre-shared-key local ' + psk +
            '\n    pre-shared-key remote ' + psk +
            '\n  exit') : (
            '\n  peer ' + standardSolutionVRF + '_' + SUID +
            '\n    description ' + standardSolutionVRF + '_' + SUID +
            '\n    address ' + costumerPrimary +
            '\n    pre-shared-key local ' + psk +
            '\n    pre-shared-key remote ' + psk +
            '\n  !' +
            '\n  peer ' + standardSolutionVRF + '_' + SUID + '_secondary' +
            '\n    description ' + standardSolutionVRF + '_' + SUID + '_secondary' +
            '\n    address ' + costumerSecondary +
            '\n    pre-shared-key local ' + psk +
            '\n    pre-shared-key remote ' + psk +
            '\n  exit'
        )) +
        '\nexit\n!' +
        '\ncrypto ikev2 profile ' + standardSolutionVRF  + '_' + SUID +
        '\n  description ' + standardSolutionVRF + '_' + SUID +
        '\n  match fvrf ae_global'+
        ((costumerSecondary === '') ?
            '\n  match identity remote address ' + costumerPrimary + ' 255.255.255.255' :
            '\n  match identity remote address ' + costumerPrimary + ' 255.255.255.255' +
            '\n  match identity remote address ' + costumerSecondary + ' 255.255.255.255') +
        '\n  authentication local pre-share' +
        '\n  authentication remote pre-share' +
        '\n  keyring local ' + standardSolutionVRF + '_' + SUID +
        '\n  lifetime ' + salifetimeIKE.replace(/["sec"]/g, '').trim() +
        '\n  ivrf '+standardSolutionVRF+
        '\nexit\n!' +
        '\nip access-list extended ' + standardSolutionVRF + '_' + SUID +
        intboundODIpPublic +
        outboundOSIpPublic +
        '\nexit\n!' +
        '\ncrypto map aevpn XXX ipsec-isakmp' +
        '\n  description ' + standardSolutionVRF + '_' + SUID +
        ((costumerSecondary === '') ?
            '\n  set peer ' + costumerPrimary :
            '\n  set peer ' + costumerPrimary + '\n  set peer ' + costumerSecondary) +
        '\n  set transform-set ' + encryptionIPSec.replace(/[-]/g, '').toLowerCase() + '-'
        + hashrfIPSec.replace(/[-]/g, '').toLowerCase() +
        '\n  set security-association lifetime seconds ' + salifetimeIPSec.replace(/["sec"]/g, '').trim() +
        '\n  set ikev2-profile ' + standardSolutionVRF + '_' + SUID +
        ((pfsIPSec === 'Disabled' || pfsIPSec === '') ? '' :
            '\n  pfs ' + pfsIPSec.replace(/["DH"]/g, '').trim().toLowerCase()) +
        '\n  match address ' + standardSolutionVRF + '_' + SUID +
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
        '\n  #sh run | i ' + standardSolutionVRF + '_' + SUID +
        '\n  #sh run | sec crypto ikev2 keyring ' + standardSolutionVRF + '_' + SUID +
        '\n  #sh run | sec crypto ikev2 profile ' + standardSolutionVRF + '_' + SUID +
        '\n  #sh run | sec ip access-list extended ' + standardSolutionVRF + '_' + SUID +
        ((costumerSecondary === '') ?
            '\n  #sh run | i ' + costumerPrimary :
            '\n  #sh run | i ' + costumerPrimary + '\n  #sh run | i ' + costumerSecondary) +
        rulePreImplementation +
        '\n\n************************************\n' +
        '*Rollback Plan*\n' +
        '************************************\n' +
        '\nconf t' +
        '\n!' +
        '\nno ip access-list extended ' + standardSolutionVRF + '_' + SUID +
        '\nno crypto map aeshared XXX ipsec-isakmp ' +
        '\nno crypto ikev2 keyring ' + standardSolutionVRF + '_' + SUID +
        '\nno crypto ikev2 profile ' + standardSolutionVRF + '_' + SUID +
        '\n!\nend\nwr mem\n\n' +
        '----------------------------------------\n' +
        '-Rollback Validation-\n' +
        '----------------------------------------' +
        '\n\nVerify that configuration was deleted from the device:' +
        '\n  #sh run | i ' + standardSolutionVRF + '_' + SUID +
        '\n  #sh run | sec crypto ikev2 keyring ' + standardSolutionVRF + '_' + SUID +
        '\n  #sh run | sec crypto ikev2 profile ' + standardSolutionVRF + '_' + SUID +
        '\n  #sh run | sec ip access-list extended ' + standardSolutionVRF + '_' + SUID +
        '\n  #sh run | sec crypto map aeshared XXX ipsec-isakmp' +
        ((costumerSecondary === '') ?
            '\n  #sh run | i ' + costumerPrimary :
            '\n  #sh run | i ' + costumerPrimary + '\n  #sh run | i ' + costumerSecondary) +
        rulePreImplementation +
        '\n\n*Results should be the same as Pre-implementation'
    );
};