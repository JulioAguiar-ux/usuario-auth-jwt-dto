import { Injectable } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { Tema } from './entities/tema.entity';

import { CreateTemaDto } from './dto/create-tema.dto';

@Injectable()
export class TemaService {

  constructor(

    @InjectRepository(Tema)
    private readonly temaRepository: Repository<Tema>,

  ) {}

  create(createTemaDto: CreateTemaDto) {

    const tema = this.temaRepository.create({
      descricao: createTemaDto.descricao,
    });

    return this.temaRepository.save(tema);

  }

  findAll() {

    return this.temaRepository.find();

  }

}