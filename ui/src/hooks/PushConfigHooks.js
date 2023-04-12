export const useRulePreImplementation = (connections,outconnections) => {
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


export const useImplementationPlanRoute = (connections, outconnections, optumPrimary, SUID) => {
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

export const useNoImplementationPlanRoute = (connections,outconnections,optumPrimary,SUID) => {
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

export const useOutboundOSIpPublic = (outconnections) => {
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

export const useIntboundODIpPublic = (connections) => {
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

export const useImplementationPlanRoutedBased = (disabled,connections, outconnections, SUID,tunnelInterface) => {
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
        value = value + '\n'+disabled+'ip route ' + arrayWO[i] + ' 255.255.255.255 Tunnel' +tunnelInterface + ' name ' + SUID;
    }
    return value;
};
