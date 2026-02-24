import { Catch, ArgumentsHost, BadRequestException } from '@nestjs/common';
import { BaseWsExceptionFilter, WsException } from '@nestjs/websockets';

@Catch()
export class AllExceptionsFilter extends BaseWsExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const client = host.switchToWs().getClient();

    console.error('Captured Error:', exception);

    let errorMessage = 'Internal server error';

    const response = exception.getResponse();
    // ValidationPipe usually returns { message: ['lap must be a number'], error: 'Bad Request', ... }
    errorMessage =
      typeof response === 'object' && response['message']
        ? response['message']
        : response;

    console.log('jed', client);
    // client.emit('error', errorMessage);
  }
}
