import { IsEmail, IsNotEmpty, MinLength, IsOptional} from 'class-validator';

export class CreateUsuarioDto {

  @IsNotEmpty()
  nome!: string;

  @IsEmail()
  @IsNotEmpty()
  email!: string;

  @IsNotEmpty()
  @MinLength(6)
  senha!: string;

  @IsOptional()
  bio?: string;

  @IsOptional()
avatar?: string;

}