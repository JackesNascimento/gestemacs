import { Injectable } from '@nestjs/common';
import { OltIntegrationService, OnuStatus } from '../../../core/interfaces/OltIntegrationService';

@Injectable()
export class ZteOltAdapter implements OltIntegrationService {
    // Opcionalmente podemos injetar um Client SSH aqui via DI no futuro.
    constructor() { }

    async authorizeOnu(macAddress: string, vlan: number, oltId: string): Promise<boolean> {
        console.log(`[ZTE Adapter] Autorizando ONU ${macAddress} na VLAN ${vlan} (OLT: ${oltId})`);
        return true;
    }

    async removeOnu(macAddress: string, oltId: string): Promise<boolean> {
        console.log(`[ZTE Adapter] Removendo ONU ${macAddress} da OLT ${oltId}`);
        return true;
    }

    async getOnuStatus(macAddress: string, oltId: string): Promise<OnuStatus> {
        console.log(`[ZTE Adapter] Buscando sinal e status da ONU ${macAddress} na OLT ${oltId}`);
        return {
            online: true,
            signal: -22.5,
            uptime: '10d 4h 32m'
        };
    }
}
