import { createContext, useContext, useState } from "react";

const FormContext = createContext();

export function useFormContext(){
    return useContext(FormContext)
}

export const FormProvider = ({ children }) => {
  
  //VpnInformation
  const [optumVPN,setOptumVPN]=useState("")
  const [optumPrimary, setOptumPrimary] = useState("");
  const [optumSecondary, setOptumSecondary] = useState("");
  const [costumerVPN,setCostumerVPN]= useState("");
  const [costumerPrimary, setCostumerPrimary] = useState("");
  const [costumerSecondary, setCostumerSecondary] = useState("");
  const [drconnection, setDrconnection] = useState(null);
  const [behindNAT, setBehindNAT] = useState(null);
  //IPSecForm
  const [psk,setPsk] = useState("")
  const [encryptionIPSec, setEncryptionIPSec] = useState("");
  const [pfsIPSec, setPfsIPSec] = useState("");
  const [hashrfIPSec, setHashrfIPSec] = useState("");
  const [salifetimeIPSec, setSalifetimeIPSec] = useState("");
  //IKEform
  const [encryptionIKE, setEncryptionIKE] = useState("");
  const [dhgroupIKE, setDhgroupIKE] = useState("");
  const [hashrfIKE, setHashrfIKE] = useState("");
  const [salifetimeIKE, setSalifetimeIKE] = useState("");
  //General Information
  const [ritm, setRitm] = useState("");
  const [date, setDate] = useState(null);
  const [thirdParty, setThirdParty] = useState("");
  const [dataCenter, setDataCenter] = useState("");
  const [eccEnginner, setEccEnginner] = useState("");
  const [vpnType, setVpnType] = useState("");
  const [scopeOfService, setScopeOfService] = useState("ECC");
  const [ikeVersion, setIkeVersion] = useState("");
  const [BPN, setBPN] = useState("");
  const [firewall, setFirewall] = useState("");
  const [SUID, setSUID] = useState("");
  const [dataCenterIp, setDataCenterIp] = useState("");
  const [RNHtype,setRNHtype] = useState("");
  const [tunnelInterface,setTunnelInterface] = useState(""); 
  const [VTIaddress,setVTIaddress] = useState("");
  //CRUD
  const [showInboundTable, setShowInboundTable] = useState(false);
  const [showOutboundTable, setShowOutboundTable] = useState(false);
  const [connections, setConnections] = useState([]);
  const [outconnections, setOutconnections] = useState([]);
  //Data
  const [dataBPN, setDataBPN] = useState({
      SCA: ['149.111.70.1','149.111.70.0/25','ae_sca','ae_shared_vpn','ae_sca'],
      Genoa: ['149.111.78.1','149.111.78.1/25','ae_genoa','ae_shared_vpn','ae_genoa'],
      LDMG: ['149.111.73.1','149.111.73.1/25','ae_dmg','ae_shared_vpn','ae_dmg']
      });
  
  const val = { optumVPN, setOptumVPN,
                optumPrimary, setOptumPrimary,
                optumSecondary, setOptumSecondary,
                costumerVPN, setCostumerVPN,
                costumerPrimary, setCostumerPrimary,
                costumerSecondary, setCostumerSecondary,
                drconnection, setDrconnection,
                behindNAT, setBehindNAT,
                psk,setPsk,
                encryptionIPSec, setEncryptionIPSec,
                pfsIPSec, setPfsIPSec,
                hashrfIPSec, setHashrfIPSec,
                salifetimeIPSec, setSalifetimeIPSec,
                encryptionIKE, setEncryptionIKE,
                dhgroupIKE, setDhgroupIKE,
                hashrfIKE, setHashrfIKE,
                salifetimeIKE, setSalifetimeIKE,
                ritm, setRitm,
                date, setDate,
                thirdParty, setThirdParty,
                dataCenter, setDataCenter,
                dataCenterIp, setDataCenterIp,
                eccEnginner, setEccEnginner,
                vpnType, setVpnType,
                scopeOfService, setScopeOfService,
                ikeVersion, setIkeVersion,
                BPN, setBPN,
                connections, setConnections,
                outconnections, setOutconnections,
                firewall, setFirewall,
                SUID, setSUID,
                showInboundTable, setShowInboundTable,
                showOutboundTable, setShowOutboundTable,
                RNHtype,setRNHtype,
                dataBPN,setDataBPN,
                tunnelInterface,setTunnelInterface,
                VTIaddress,setVTIaddress
              };

  return (
    <FormContext.Provider value={val}>
        {children}
    </FormContext.Provider>
  );
};
