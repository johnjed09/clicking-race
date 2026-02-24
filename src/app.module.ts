import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ClickingRaceGateway as ClickingRaceGateway } from './clicking-race-gateway/clicking-race-gateway.gateway';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService, ClickingRaceGateway],
})
export class AppModule {}
