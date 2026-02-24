import { IsNumber, IsOptional } from 'class-validator';

export class LapMessageDto {
  @IsNumber()
  @IsOptional()
  lap: number = 1;

  @IsNumber()
  @IsOptional()
  lapTime: number = 5;
}
