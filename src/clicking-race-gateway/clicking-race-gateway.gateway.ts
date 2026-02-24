import {
  BaseWsExceptionFilter,
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
  WsException,
  WsResponse,
} from '@nestjs/websockets';
import { setTimeout } from 'timers/promises';
import { Server, Socket } from 'socket.io';
import { LapMessageDto } from './click-race-request.dto';
import { UseFilters, UsePipes, ValidationPipe } from '@nestjs/common';
import { AllExceptionsFilter } from './click-race.error';

@WebSocketGateway()
export class ClickingRaceGateway {
  @WebSocketServer()
  server: Server;

  @UseFilters(new AllExceptionsFilter())
  @UsePipes(new ValidationPipe())
  @SubscribeMessage('message')
  async handleMessage(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: LapMessageDto,
  ) {
    const { lap, lapTime } = data;
    const lapTimeInMilleseconds = lapTime * 1000;
    let currentLap = 0;

    while (true) {
      if (currentLap == lap) break;
      currentLap++;
      await setTimeout(lapTimeInMilleseconds); // delay
      console.log(`Lap (${currentLap}/${lap})`);
      client.emit('events', `Lap (${currentLap}/${lap})`);
    }

    console.log('Finished!');
    client.emit('events', 'Finished!');
  }
}
