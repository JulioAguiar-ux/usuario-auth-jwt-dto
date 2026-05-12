import { IsOptional } from 'class-validator';

export class UpdateUsuarioDto {

  @IsOptional()
  nome?: string;

  @IsOptional()
  bio?: string;

  @IsOptional()
  avatar?: string;
}