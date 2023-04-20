##from flask import Flask, request
##import json

from flask import Flask, request, jsonify
from flask_cors import CORS
import time


app = Flask(__name__)
CORS(app)

@app.route('/findVpnConfiguration', methods=['POST'])
def vpn_lookup():
    data = request.get_json()
    print(data)
    username = data['username']
    password = data['password']
    dataCenter = data['dataCenter']
    peerIpAddress = data['peerIpAddress']
    suid = data['suid']
    result = 'Data Center: ' + dataCenter + '\n' + 'Peer IP: ' + peerIpAddress + '\n' + '''
crypto ikev2 keyring eelkay
peer eelkay
    description eelkay
    address 36.34.54.21
    pre-shared-key local Yc0GmZGl8HJcCcnSHzjIsgu4N69YvuPV
    pre-shared-key remote Yc0GmZGl8HJcCcnSHzjIsgu4N69YvuPV
exit
exit
!
crypto ikev2 profile eelkay
description eelkay
match identity remote address 36.34.54.21 255.255.255.255
authentication local pre-share
authentication remote pre-share
keyring local eelkay
lifetime 3600
exit
!
ip access-list extended eelkay
permit ip host 149.111.18.1 host 72.34.34.1
exit
!
crypto map aevpn XXX ipsec-isakmp
description eelkay
set peer 36.34.54.21
set transform-set aes256-sha256
set security-association lifetime seconds 3600
set ikev2-profile eelkay
pfs group 14
match address eelkay
exit
!
ip route 72.34.34.1 255.255.255.255 168.183.70.9 name eelkay'''

    output = {
        'dataCenter': dataCenter.lower(),
        'peerIpAddress': peerIpAddress.lower(),
        'suid':suid.upper(),
        'result' : result
    }
    time.sleep(3)
    return jsonify(output)

@app.route('/sendCommand', methods=['POST'])
def get_command():
    data = request.get_json()
    print(data)
    devices = data['devices']
    commands = data['commands']
    username = data['username']
    password = data['password']
    devices = devices.split(',')
    print(devices)
    result = devices[0] + '# ' + commands +'\n' + '''
Interface             IP-Address      OK?    Method Status     	Protocol
GigabitEthernet0/1    unassigned      YES    unset  up         	up
GigabitEthernet0/2    192.168.190.235 YES    unset  up         	up
GigabitEthernet0/3    unassigned      YES    unset  up         	up
GigabitEthernet0/4    192.168.191.2   YES    unset  up         	up
TenGigabitEthernet2/1 unassigned      YES    unset  up         	up
TenGigabitEthernet2/2 unassigned      YES    unset  up         	up
TenGigabitEthernet2/3 unassigned      YES    unset  up         	up
TenGigabitEthernet2/4 unassigned      YES    unset  down       	down
GigabitEthernet36/1   unassigned      YES    unset  down        down
GigabitEthernet36/2   unassigned      YES    unset  down        down
GigabitEthernet36/11  unassigned      YES    unset  down       	down
GigabitEthernet36/25  unassigned      YES    unset  down       	down 
Te36/45               unassigned      YES    unset  down       	down
Te36/46               unassigned      YES    unset  down       	down
Te36/47               unassigned      YES    unset  down       	down
Te36/48               unassigned      YES    unset  down       	down
Virtual36             unassigned      YES    unset  up         	up''' + '\n' + '*'*80 + '\n'+ devices[1] + '# ' + commands +'\n' + '''
Interface             IP-Address      OK?    Method Status     	Protocol
GigabitEthernet0/1    unassigned      YES    unset  up         	up
GigabitEthernet0/2    192.168.190.235 YES    unset  up         	up
GigabitEthernet0/3    unassigned      YES    unset  up         	up
GigabitEthernet0/4    192.168.191.2   YES    unset  up         	up
TenGigabitEthernet2/1 unassigned      YES    unset  up         	up
TenGigabitEthernet2/2 unassigned      YES    unset  up         	up
TenGigabitEthernet2/3 unassigned      YES    unset  up         	up
TenGigabitEthernet2/4 unassigned      YES    unset  down       	down
GigabitEthernet36/1   unassigned      YES    unset  down        down
GigabitEthernet36/2   unassigned      YES    unset  down        down
GigabitEthernet36/11  unassigned      YES    unset  down       	down
GigabitEthernet36/25  unassigned      YES    unset  down       	down 
Te36/45               unassigned      YES    unset  down       	down
Te36/46               unassigned      YES    unset  down       	down
Te36/47               unassigned      YES    unset  down       	down
Te36/48               unassigned      YES    unset  down       	down
Virtual36             unassigned      YES    unset  up         	up''' + '\n' + '*'*80 + '\n'+ devices[2] + '# ' + commands +'\n' + '''
Interface             IP-Address      OK?    Method Status     	Protocol
GigabitEthernet0/1    unassigned      YES    unset  up         	up
GigabitEthernet0/2    192.168.190.235 YES    unset  up         	up
GigabitEthernet0/3    unassigned      YES    unset  up         	up
GigabitEthernet0/4    192.168.191.2   YES    unset  up         	up
TenGigabitEthernet2/1 unassigned      YES    unset  up         	up
TenGigabitEthernet2/2 unassigned      YES    unset  up         	up
TenGigabitEthernet2/3 unassigned      YES    unset  up         	up
TenGigabitEthernet2/4 unassigned      YES    unset  down       	down
GigabitEthernet36/1   unassigned      YES    unset  down        down
GigabitEthernet36/2   unassigned      YES    unset  down        down
GigabitEthernet36/11  unassigned      YES    unset  down       	down
GigabitEthernet36/25  unassigned      YES    unset  down       	down 
Te36/45               unassigned      YES    unset  down       	down
Te36/46               unassigned      YES    unset  down       	down
Te36/47               unassigned      YES    unset  down       	down
Te36/48               unassigned      YES    unset  down       	down
Virtual36             unassigned      YES    unset  up         	up'''
    output = {
        'devices': devices,
        'commands': commands,
        'username': username,
        'password': password,
        'result' : result
    }
    time.sleep(3)
    return jsonify(output)

if __name__ == '__main__':
    app.run(debug=True)
