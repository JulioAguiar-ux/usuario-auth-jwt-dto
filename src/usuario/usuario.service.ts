import { Injectable } from '@nestjs/common';
import {Usuario} from "./usuario.entity";
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUsuarioDto } from '../usuario/dto/usuario.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsuarioService {

constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
){}

async create(data: CreateUsuarioDto) {

  const hashedPassword = await bcrypt.hash(data.senha, 10);

  const user = this.usuarioRepository.create({
    ...data,
    senha: hashedPassword,
  });

  return this.usuarioRepository.save(user);
}


  findAll() {
    return this.usuarioRepository.find();
  }

  findById(id: number) {
    return this.usuarioRepository.findOne({
      where: { id },
    });
  }

  async update(id: number, data: Partial<Usuario>) {
    await this.usuarioRepository.update(id, data);
    return this.findById(id);
  }

  async delete(id: number) {
    return this.usuarioRepository.delete(id);
  }


  findByEmail(email: string) {
  return this.usuarioRepository.findOne({
    where: { email },
  });
}


}
