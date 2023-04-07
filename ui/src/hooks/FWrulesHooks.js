export const useFWrulesConfigSUID = (theObjet, properties, SUID) =>  {
    const connections = theObjet.map(theObjet => theObjet[properties]);
    let arrayValue = [];
    let auxArray = [];
    let value = '';
    for (let i = 0; i < connections.length; i++) {
        arrayValue.push(connections[i].trim().split('\n'));
    }
    for (let i = 0; i < arrayValue.length; i++) {
        for (let n = 0; n < arrayValue[i].length; n++) {
            auxArray.push(arrayValue[i][n]);
        }
    }
    let setRepeated = new Set(auxArray);
    let arrayWO = Array.from(setRepeated);
    for (let i = 0; i < arrayWO.length; i++) {
        value = value + SUID + '_' + arrayWO[i].trim() + '\n';
    }

    return value;
}

export const useFWrulesConfig = (theObjet, properties) =>  {
    const connections = theObjet.map(theObjet => theObjet[properties]);
    let arrayValue = [];
    let auxArray = [];
    let value = '';
    for (let i = 0; i < connections.length; i++) {
        arrayValue.push(connections[i].trim().split('\n'));
    }
    for (let i = 0; i < arrayValue.length; i++) {
        for (let n = 0; n < arrayValue[i].length; n++) {
            auxArray.push(arrayValue[i][n]);
        }
    }
    let setSinRepetidos = new Set(auxArray);
    let arrayWO = Array.from(setSinRepetidos);
    for (let i = 0; i < arrayWO.length; i++) {
        value = value + arrayWO[i].trim() + '\n';
    }

    return value;
}
