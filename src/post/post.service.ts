import { Injectable } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { Post } from './post.entity';

import { UsuarioService } from '../usuario/usuario.service';

import { Tema } from '../tema/entities/tema.entity';

@Injectable()
export class PostService {

  constructor(

    @InjectRepository(Post)
    private readonly postRepository: Repository<Post>,

    @InjectRepository(Tema)
    private readonly temaRepository: Repository<Tema>,

    private readonly usuarioService: UsuarioService,

  ) {}

  async create(
    conteudo: string,
    usuarioId: number,
    temaId: number,
  ) {

    const usuario =
      await this.usuarioService.findById(usuarioId);

    if (!usuario) {
      throw new Error('Usuário não encontrado');
    }

    const tema = await this.temaRepository.findOne({
      where: {
        id: temaId,
      },
    });

    if (!tema) {
      throw new Error('Tema não encontrado');
    }

    const post = this.postRepository.create({
      conteudo,
      usuario,
      tema,
    });

    return this.postRepository.save(post);

  }

  findAll() {

    return this.postRepository.find({

      relations: [
        'usuario',
        'tema',
      ],

      order: {
        criadoEm: 'DESC',
      },

    });

  }

}