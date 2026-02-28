import { Module } from '@nestjs/common';
import { OltIntegrationService } from './core/interfaces/OltIntegrationService';
import { ZteOltAdapter } from './infrastructure/adapters/zte/ZteOltAdapter';
import { OnuController } from './presentation/controllers/OnuController';
import { GenieAcsModule } from './genieacs.module';

@Module({
    imports: [GenieAcsModule],
    controllers: [OnuController],
    providers: [
        {
            provide: OltIntegrationService,
            useClass: ZteOltAdapter,
        },
    ],
    exports: [OltIntegrationService],
})
export class OltModule { }
