export interface OnuStatus {
    online: boolean;
    signal: number;
    uptime: string;
}

export abstract class OltIntegrationService {
    /**
     * Autoriza fisicamente a ONU na rede (Camada 2 / OMCI)
     * @param macAddress Endereço MAC da ONU
     * @param vlan VLAN dedicada ao cliente
     * @param oltId Identificador da OLT
     */
    abstract authorizeOnu(macAddress: string, vlan: number, oltId: string): Promise<boolean>;

    /**
     * Remove a ONU da OLT
     * @param macAddress Endereço MAC da ONU
     * @param oltId Identificador da OLT
     */
    abstract removeOnu(macAddress: string, oltId: string): Promise<boolean>;

    /**
     * Obtém o status atual da ONU na OLT
     * @param macAddress Endereço MAC da ONU
     * @param oltId Identificador da OLT
     */
    abstract getOnuStatus(macAddress: string, oltId: string): Promise<OnuStatus>;
}
