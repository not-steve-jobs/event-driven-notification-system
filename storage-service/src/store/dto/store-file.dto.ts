import { IsNotEmpty, IsString } from 'class-validator';

export class StoreFileDto {
  @IsString()
  @IsNotEmpty()
  payload: string;
}
