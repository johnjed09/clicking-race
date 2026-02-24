import { Test, TestingModule } from '@nestjs/testing';
import { ClickingRaceGateway } from './clicking-race-gateway.gateway';

describe('ClickingRaceGatewayGateway', () => {
  let gateway: ClickingRaceGateway;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ClickingRaceGateway],
    }).compile();

    gateway = module.get<ClickingRaceGateway>(ClickingRaceGateway);
  });

  it('should be defined', () => {
    expect(gateway).toBeDefined();
  });
});
