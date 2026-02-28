import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { OltIntegrationService } from '../../core/interfaces/OltIntegrationService';
import { GenieAcsService } from '../../infrastructure/genieacs/GenieAcsService';

@Controller('api/onu')
export class OnuController {
    constructor(
        private readonly oltService: OltIntegrationService,
        private readonly genieAcsService: GenieAcsService,
    ) { }

    @Post('provision')
    @HttpCode(HttpStatus.OK)
    async provision(@Body() body: any): Promise<any> {
        const { macAddress, vlan, oltId, pppoeUser, pppoePass } = body;

        if (!macAddress || !vlan || !oltId) {
            return { error: 'Parâmetros macAddress, vlan e oltId são obrigatórios.' };
        }

        // 1. Autorização Física na OLT
        await this.oltService.authorizeOnu(macAddress, vlan, oltId);

        // 2. Configura PPPoE via GenieACS (quando a ONU estiver online via TR-069)
        if (pppoeUser && pppoePass) {
            await this.genieAcsService.configurePPPoE(macAddress, pppoeUser, pppoePass);
        }

        return { message: 'Provisionamento de Camada 2 e Camada 3 iniciado com sucesso.' };
    }

    @Post('wifi')
    @HttpCode(HttpStatus.OK)
    async configureWifi(@Body() body: any): Promise<any> {
        const { macAddress, ssid, password } = body;

        if (!macAddress || !ssid || !password) {
            return { error: 'Parâmetros macAddress, ssid e password são obrigatórios.' };
        }

        await this.genieAcsService.configureWifi(macAddress, ssid, password);
        return { message: 'Comando de configuração Wi-Fi (Push) enviado.' };
    }

    @Post('reboot')
    @HttpCode(HttpStatus.OK)
    async reboot(@Body() body: any): Promise<any> {
        const { macAddress } = body;

        if (!macAddress) {
            return { error: 'Parâmetro macAddress é obrigatório.' };
        }

        await this.genieAcsService.rebootDevice(macAddress);
        return { message: 'Comando de reboot enviado ao GenieACS.' };
    }
}
