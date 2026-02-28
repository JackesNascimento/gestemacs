import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { GenieAcsService } from '../../infrastructure/genieacs/GenieAcsService';

@Controller('api/webhook')
export class WebhookController {
    constructor(private readonly genieAcsService: GenieAcsService) { }

    @Post('genieacs')
    @HttpCode(HttpStatus.OK)
    async handleGenieAcsWebhook(@Body() body: any): Promise<any> {
        const { serialNumber, eventCode, oui, productClass } = body;

        if (!serialNumber || !eventCode) {
            return { error: 'Formato de notificação do GenieACS inválido.' };
        }

        console.log(`[Webhook] Evento TR-069 recebido da ONU ${serialNumber}. Evento: ${eventCode}`);

        if (eventCode.includes('0 BOOTSTRAP')) {
            console.log(`[Webhook/ZTP] ONU Nova ou Resetada detectada: ${serialNumber}`);
        } else if (eventCode.includes('1 BOOT')) {
            console.log(`[Webhook] ONU reiniciou: ${serialNumber}`);
        }

        return { received: true };
    }
}
