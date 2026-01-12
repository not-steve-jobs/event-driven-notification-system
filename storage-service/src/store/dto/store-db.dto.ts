import { IsNotEmpty, IsString } from 'class-validator';

export class StoreDbDto {
  @IsString()
  @IsNotEmpty()
  payload: string;
}
