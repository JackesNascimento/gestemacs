import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { lastValueFrom } from 'rxjs';

@Injectable()
export class GenieAcsService {
    private baseUrl: string;

    constructor(
        private readonly httpService: HttpService,
        private readonly configService: ConfigService,
    ) {
        // Busca a variável do arquivo .env ou usa localhost como fallback
        this.baseUrl = this.configService.get<string>('GENIEACS_API_URL') || 'http://localhost:7557';
    }

    /**
     * Busca um dispositivo pelo MAC Address (SerialNumber)
     */
    async getDeviceByMac(macAddress: string): Promise<any> {
        console.log(`[GenieACS] Buscando dispositivo com MAC: ${macAddress}`);
        // Codifica a query ou manda na rota base diretamente se já devidamente encoded
        const url = `${this.baseUrl}/devices/?query={"_deviceId._SerialNumber":"${macAddress}"}`;

        // const response = await lastValueFrom(this.httpService.get(url));
        // return response.data;
        return {};
    }

    /**
     * Envia um "Push" para alterar SSID e Senha do Wi-Fi
     */
    async configureWifi(macAddress: string, ssid: string, password: string): Promise<boolean> {
        console.log(`[GenieACS] Configurando Wi-Fi da ONU ${macAddress} (SSID: ${ssid})`);

        const task = {
            name: 'setParameterValues',
            parameterValues: [
                ['InternetGatewayDevice.LANDevice.1.WLANConfiguration.1.SSID', ssid, 'xsd:string'],
                ['InternetGatewayDevice.LANDevice.1.WLANConfiguration.1.PreSharedKey.1.PreSharedKey', password, 'xsd:string'],
            ]
        };

        // await lastValueFrom(this.httpService.post(`${this.baseUrl}/devices/${macAddress}/tasks`, task));
        return true;
    }

    /**
     * Configura o usuário e senha do PPPoE
     */
    async configurePPPoE(macAddress: string, pppoeUser: string, pppoePass: string): Promise<boolean> {
        console.log(`[GenieACS] Configurando PPPoE da ONU ${macAddress} (User: ${pppoeUser})`);

        const task = {
            name: 'setParameterValues',
            parameterValues: [
                ['InternetGatewayDevice.WANDevice.1.WANConnectionDevice.1.WANPPPConnection.1.Username', pppoeUser, 'xsd:string'],
                ['InternetGatewayDevice.WANDevice.1.WANConnectionDevice.1.WANPPPConnection.1.Password', pppoePass, 'xsd:string'],
            ]
        };

        // await lastValueFrom(this.httpService.post(`${this.baseUrl}/devices/${macAddress}/tasks`, task));
        return true;
    }

    /**
     * Reinicia o equipamento remotamente
     */
    async rebootDevice(macAddress: string): Promise<boolean> {
        console.log(`[GenieACS] Solicitando reboot remoto da ONU ${macAddress}`);

        const task = { name: 'reboot' };

        // await lastValueFrom(this.httpService.post(`${this.baseUrl}/devices/${macAddress}/tasks`, task));
        return true;
    }
}
