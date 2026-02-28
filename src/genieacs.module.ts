import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { GenieAcsService } from './infrastructure/genieacs/GenieAcsService';
import { WebhookController } from './presentation/controllers/WebhookController';

@Module({
    imports: [HttpModule],
    controllers: [WebhookController],
    providers: [GenieAcsService],
    exports: [GenieAcsService],
})
export class GenieAcsModule { }
