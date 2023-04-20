import { useFWrulesConfigSUID } from '../FWrulesHooks';
import { useFWrulesConfig } from '../FWrulesHooks';
import { useFormContext } from '../../contexts/FormContext';

export const FWrulesTextField = () => {

    const { ikeVersion,
        thirdParty,
        dataCenter,
        costumerPrimary,
        firewall,
        ritm,SUID,
        connections,
        outconnections,
        showInboundTable,
        showOutboundTable } = useFormContext();
   
    const PSIpPublicSUID = useFWrulesConfigSUID(connections, 'PartnerSourceIpPublic', SUID);
    const PSIpPublic = useFWrulesConfig(connections, 'PartnerSourceIpPublic');
    const ODIpPublic = useFWrulesConfig(connections, 'OptumDestinationIpPublic');
    const portsInbound = useFWrulesConfig(connections, 'Ports');
    const protocolInbound = useFWrulesConfig(connections, 'Protocol');

    const OSIpPrivate = useFWrulesConfig(outconnections, 'OptumSourceIpPrivate');
    const PDIpPublicSUID = useFWrulesConfigSUID(outconnections, 'PartnerDestinationIpPublic', SUID);
    const PDIpPublic = useFWrulesConfig(outconnections, 'PartnerDestinationIpPublic');
    const portsOutbound = useFWrulesConfig(outconnections, 'Ports');
    const protocolOutbound = useFWrulesConfig(outconnections, 'Protocol');   

    return (
        '------------------------!!!!!!!!!!!!!------------------------' +
        '\nVersion: ' + ikeVersion +
        '\nCostumer: ' + thirdParty +
        '\nData Center: ' + dataCenter +
        '\nPeer IP: ' + costumerPrimary +
        '\nFirewall: ' + firewall +
        '\nRITM Number: ' + ritm +
        '\n------------------------!!!!!!!!!!!!!------------------------' +
        '\nADDING PEER IP TO THE VPN CUSTOMER GROUP' +
        '\nSo 1st need to add the Peer to ' + firewall + '-ext01 and 02' +
        '\n\nSource Host && Source Address:\nN/A\n\nDestination Host && Destination Address && Service/Port && Protocol/AppID:\nSame as today\n\nSpecial Instructions' +
        '\nOn ' + firewall + '-ext01 and 02 please add Peer address ' + SUID + '_' + costumerPrimary + ' to the VPN-customers group (NOT a new Rule)' +
        (showInboundTable ?
            '\n**********************!!!!!!!!!!!!!!!***********************' +
            '\n******************INBOUND RULE*********************' +
            '\nSource Host: \n' + PSIpPublicSUID +
            '\nSource Adreess: \n' + PSIpPublic +
            '\nDestination Host && Destination Address:\n' + ODIpPublic +
            '\nService/Port:\n' + portsInbound +
            '\nProtocol/AppID:\n' + protocolInbound +
            '\nOn ' + firewall + '_int01 and 02 please add new inbound rule for ' + SUID : '') +
        (showOutboundTable ?
            '\n**********************!!!!!!!!!!!!!!!***********************' +
            '\n******************OUTBOUND RULE*********************' +
            '\nSource Host && Source Address: \n' + OSIpPrivate +
            '\nDestination Host: \n' + PDIpPublicSUID +
            '\nDestination Address: \n' + PDIpPublic +
            '\nService/Port:\n' + portsOutbound +
            '\nProtocol/AppID:\n' + protocolOutbound +
            '\nOn ' + firewall + '_int01 and 02 please add new outbound rule for ' + SUID + '\n' : '')

    );
};