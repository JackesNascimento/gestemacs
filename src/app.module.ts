import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { OltModule } from './olt.module';
import { GenieAcsModule } from './genieacs.module';

@Module({
    imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        OltModule,
        GenieAcsModule,
    ],
})
export class AppModule { }
