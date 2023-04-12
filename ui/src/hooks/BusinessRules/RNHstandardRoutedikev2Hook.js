import { useRulePreImplementation } from '../PushConfigHooks';
import { useImplementationPlanRoutedBased } from '../PushConfigHooks';
import { useFormContext } from '../../contexts/FormContext';

export const useRNHstandardRoutedikev2 = () => {
    
    const {
		connections,
		hashrfIPSec,
		encryptionIPSec,
		outconnections,
		costumerPrimary,
		costumerSecondary,
		optumPrimary,
		SUID,
		salifetimeIKE,
		dataCenter,
		psk,
        tunnelInterface,
        VTIaddress,
        dataBPN,
        BPN
    } = useFormContext();


    const SUID_BPN = dataBPN[BPN]?.[2] +'_'+ SUID;
    const sharedVRF = dataBPN[BPN]?.[3];
    const rulePreImplementation = useRulePreImplementation(connections,outconnections);
    const implementationPlanRouteBasedPrimary = useImplementationPlanRoutedBased('',connections, outconnections,SUID_BPN,parseInt(tunnelInterface, 10));
    const implementationPlanRouteBasedSecondary = useImplementationPlanRoutedBased('',connections, outconnections,SUID_BPN,parseInt(tunnelInterface, 10)+1);
    const noImplementationPlanRouteBasedPrimary = useImplementationPlanRoutedBased('no ',connections, outconnections,SUID_BPN,parseInt(tunnelInterface, 10));
    const noImplementationPlanRouteBasedSecondary = useImplementationPlanRoutedBased('no ',connections, outconnections,SUID_BPN,parseInt(tunnelInterface, 10)+1);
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
        '\n  #sh run | i ' + SUID_BPN +
        '\n  #sh run | sec crypto ikev2 keyring ' + SUID_BPN +
        '\n  #sh run | sec crypto ikev2 profile ' + SUID_BPN +
        '\n  #sh run | sec crypto ipsec profile ' + SUID_BPN +
        ((costumerSecondary === '') ?
            '\n  #sh run | sec interface Tunnel' + tunnelInterface :
            '\n  #sh run | sec interface Tunnel' + tunnelInterface + '\n  #sh run | sec interface Tunnel' + (parseInt(tunnelInterface, 10)+1)) +
            ((costumerSecondary === '') ?
            '\n  #sh run | i Tunnel' + tunnelInterface :
            '\n  #sh run | i Tunnel' + tunnelInterface + '\n  #sh run | i Tunnel' + (parseInt(tunnelInterface, 10)+1)) +
        ((costumerSecondary === '') ?
            '\n  #sh run | i ' + costumerPrimary :
            '\n  #sh run | i ' + costumerPrimary + '\n  #sh run | i ' + costumerSecondary) +
        rulePreImplementation +
        '\n+Save current configuration\n' +
        '  #terminal length 0\n' +
        '  #sh run\n' +
        '+See what is the next available tunnel interface\n' +
        '  #sh run | i Tunnel\n' +
        '+How this change was tested prior to implementing?\n' +
        '  There are other VPN tunnels for ' + dataCenter + ' that follows the same configuration.\n' +
        '  I am using them as a template, modifying and adding new values\n!\n' +
        '************************************\n' +
        '-Implementation Plan-\n' +
        '************************************\n' +
        'PSK: ' + psk + '\n' +
        '\nconf t\n!' +
        '\ncrypto ikev2 keyring ' + SUID_BPN +
        ((costumerSecondary === '') ? (
            '\n  peer ' + SUID_BPN +
            '\n    description ' + SUID_BPN +
            '\n    address ' + costumerPrimary +
            '\n    pre-shared-key local ' + psk +
            '\n    pre-shared-key remote ' + psk +
            '\n  exit') : (
            '\n  peer ' + SUID_BPN +
            '\n    description ' + SUID_BPN +
            '\n    address ' + costumerPrimary +
            '\n    pre-shared-key local ' + psk +
            '\n    pre-shared-key remote ' + psk +
            '\n  !' +
            '\n  peer ' + SUID_BPN + '_secondary' +
            '\n    description ' + SUID_BPN + '_secondary' +
            '\n    address ' + costumerSecondary +
            '\n    pre-shared-key local ' + psk +
            '\n    pre-shared-key remote ' + psk +
            '\n  exit'
        )) +
        '\nexit\n!' +
        '\ncrypto ikev2 profile ' + SUID_BPN +
        '\n  description ' + SUID_BPN +
        '\n  match fvrf ' + sharedVRF +
        ((costumerSecondary === '') ?
            '\n  match identity remote address ' + costumerPrimary + ' 255.255.255.255' :
            '\n  match identity remote address ' + costumerPrimary + ' 255.255.255.255' +
            '\n  match identity remote address ' + costumerSecondary + ' 255.255.255.255') +
        '\n  authentication local pre-share' +
        '\n  authentication remote pre-share' +
        '\n  keyring local ' + SUID_BPN +
        '\n  ivrf ' + sharedVRF +
        '\n  lifetime ' + salifetimeIKE.replace(/["sec"]/g, '').trim() +
        '\nexit\n!' +
        '\ncrypto ipsec profile ' + SUID_BPN +
        '\n  set transform-set ' + encryptionIPSec.replace(/[-]/g, '').toLowerCase() + '-'
        + hashrfIPSec.replace(/[-]/g, '').toLowerCase() +
        '\n  set ikev2-profile ' + SUID_BPN +
        ((costumerSecondary === '') ? (
        '\n!\nInterface Tunnel'+tunnelInterface+
        '\n  description '+SUID_BPN+
        '\n  ip vrf forwarding '+sharedVRF+
        '\n  ip address '+VTIaddress+' 255.255.255.252'+
        '\n  ip mtu 1400'+
        '\n  ip tcp adjust-mss 1379'+
        '\n  tunnel source'+optumPrimary+
        '\n  tunnel mode ipsec ipv4'+       
        '\n  tunnel destination '+costumerPrimary+
        '\n  tunnel vrf '+sharedVRF+
        '\n  tunnel protection ipsec profile '+SUID_BPN+       
        '\n  ip virtual-reassembly') : (
        '\n!\nInterface Tunnel'+tunnelInterface+
        '\n  description '+SUID_BPN+
        '\n  ip vrf forwarding '+sharedVRF+
        '\n  ip address '+VTIaddress+' 255.255.255.252'+
        '\n  ip mtu 1400'+
        '\n  ip tcp adjust-mss 1379'+
        '\n  tunnel source'+optumPrimary+
        '\n  tunnel mode ipsec ipv4'+       
        '\n  tunnel destination '+costumerPrimary+
        '\n  tunnel vrf '+sharedVRF+
        '\n  tunnel protection ipsec profile '+SUID_BPN+       
        '\n  ip virtual-reassembly'+  
        '\n!\nInterface Tunnel'+(parseInt(tunnelInterface, 10)+1)+
        '\n  description '+SUID_BPN+
        '\n  ip vrf forwarding '+sharedVRF+
        '\n  ip address '+VTIaddress+' 255.255.255.252'+
        '\n  ip mtu 1400'+
        '\n  ip tcp adjust-mss 1379'+
        '\n  tunnel source'+optumPrimary+
        '\n  tunnel mode ipsec ipv4'+       
        '\n  tunnel destination '+costumerSecondary+
        '\n  tunnel vrf '+sharedVRF+
        '\n  tunnel protection ipsec profile '+SUID_BPN+       
        '\n  ip virtual-reassembly'
        )) +
        '\n!'+
        ((costumerSecondary === '') ?
            implementationPlanRouteBasedPrimary :
            implementationPlanRouteBasedPrimary +
            implementationPlanRouteBasedSecondary) +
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
        '\n  #sh run | i ' + SUID_BPN +
        '\n  #sh run | sec crypto ikev2 keyring ' + SUID_BPN +
        '\n  #sh run | sec crypto ikev2 profile ' + SUID_BPN +
        '\n  #sh run | sec crypto ipsec profile ' + SUID_BPN +
        ((costumerSecondary === '') ?
            '\n  #sh run | sec interface Tunnel' + tunnelInterface :
            '\n  #sh run | sec interface Tunnel' + tunnelInterface + '\n  #sh run | sec interface Tunnel' + (parseInt(tunnelInterface, 10)+1)) +
        ((costumerSecondary === '') ?
            '\n  #sh run | i Tunnel' + tunnelInterface :
            '\n  #sh run | i Tunnel' + tunnelInterface + '\n  #sh run | i Tunnel' + (parseInt(tunnelInterface, 10)+1)) +
        ((costumerSecondary === '') ?
            '\n  #sh run | i ' + costumerPrimary :
            '\n  #sh run | i ' + costumerPrimary + '\n  #sh run | i ' + costumerSecondary) +
        rulePreImplementation +
        '\n\n************************************\n' +
        '*Rollback Plan*\n' +
        '************************************\n' +
        '\nconf t' +
        '\n!' +
        ((costumerSecondary === '') ?
            '\nno interface Tunnel' + tunnelInterface :
            '\nno interface Tunnel' + tunnelInterface + '\nno interface Tunnel' + (parseInt(tunnelInterface, 10)+1)) +
        '\nno crypto ipsec profile ' + SUID_BPN +
        '\nno crypto ikev2 keyring ' + SUID_BPN +
        '\nno crypto ikev2 profile ' + SUID_BPN +
        ((costumerSecondary === '') ?
            noImplementationPlanRouteBasedPrimary :
            noImplementationPlanRouteBasedPrimary +
            noImplementationPlanRouteBasedSecondary) +
        '\n!\nend\nwr mem\n\n' +
        '----------------------------------------\n' +
        '-Rollback Validation-\n' +
        '----------------------------------------' +
        '\n\nVerify that configuration was deleted from the device:' +
        '\n  #sh run | i ' + SUID_BPN +
        '\n  #sh run | sec crypto ikev2 keyring ' + SUID_BPN +
        '\n  #sh run | sec crypto ikev2 profile ' + SUID_BPN +
        '\n  #sh run | sec crypto ipsec profile ' + SUID_BPN +
        ((costumerSecondary === '') ?
            '\n  #sh run | sec interface Tunnel' + tunnelInterface :
            '\n  #sh run | sec interface Tunnel' + tunnelInterface + '\n  #sh run | sec interface Tunnel' + (parseInt(tunnelInterface, 10)+1)) +
            ((costumerSecondary === '') ?
            '\n  #sh run | i Tunnel' + tunnelInterface :
            '\n  #sh run | i Tunnel' + tunnelInterface + '\n  #sh run | i Tunnel' + (parseInt(tunnelInterface, 10)+1)) +
        ((costumerSecondary === '') ?
            '\n  #sh run | i ' + costumerPrimary :
            '\n  #sh run | i ' + costumerPrimary + '\n  #sh run | i ' + costumerSecondary) +
        rulePreImplementation +
        '\n\n*Results should be the same as Pre-implementation'
    );
};