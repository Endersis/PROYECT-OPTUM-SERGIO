import { FWrulesConfigSUID } from '../../../hooks/FWrulesHooks';
import { FWrulesConfig } from '../../../hooks/FWrulesHooks';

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
            '\nSource Host: \n' + FWrulesConfigSUID(connections, 'PartnerSourceIpPublic', SUID) +
            '\nSource Adreess: \n' + FWrulesConfig(connections, 'PartnerSourceIpPublic') +
            '\nDestination Host && Destination Address:\n' + FWrulesConfig(connections, 'OptumDestinationIpPublic') +
            '\nService/Port:\n' + FWrulesConfig(connections, 'Ports') +
            '\nProtocol/AppID:\n' + FWrulesConfig(connections, 'Protocol') +
            '\nOn ' + firewall + '_int01 and 02 please add new inbound rule for ' + SUID : '') +
        (showOutboundTable ?
            '\n**********************!!!!!!!!!!!!!!!***********************' +
            '\n******************OUTBOUND RULE*********************' +
            '\nSource Host && Source Address: \n' + FWrulesConfig(outconnections, 'OptumSourceIpPrivate') +
            '\nDestination Host: \n' + FWrulesConfigSUID(outconnections, 'PartnerDestinationIpPublic', SUID) +
            '\nDestination Address: \n' + FWrulesConfig(outconnections, 'PartnerDestinationIpPublic') +
            '\nService/Port:\n' + FWrulesConfig(outconnections, 'Ports') +
            '\nProtocol/AppID:\n' + FWrulesConfig(outconnections, 'Protocol') +
            '\nOn ' + firewall + '_int01 and 02 please add new outbound rule for ' + SUID + '\n' : '')

    );
};