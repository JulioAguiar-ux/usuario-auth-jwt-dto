import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsuarioService } from '../usuario/usuario.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {

  constructor(
    private readonly usuarioService: UsuarioService,
    private readonly jwtService: JwtService,
  ) {}

async login(data: { email: string; senha: string }) {

  const user = await this.usuarioService.findByEmail(data.email);

  if (!user) {
    throw new UnauthorizedException('Usuario não encontrado');
  }

  const isPasswordValid = await bcrypt.compare(data.senha, user.senha);

  if (!isPasswordValid) {
    throw new UnauthorizedException('senha invalida');
  }

  const payload = {
    sub: user.id,
    email: user.email,
  };

  return {
    access_token: this.jwtService.sign(payload),
  };
}

 
}