import {
  Controller,
  Get,
  Post,
  Body,
} from '@nestjs/common';

import { TemaService } from './tema.service';

import { CreateTemaDto } from './dto/create-tema.dto';

@Controller('tema')
export class TemaController {

  constructor(
    private readonly temaService: TemaService,
  ) {}

  @Post()
  create(@Body() createTemaDto: CreateTemaDto) {

    return this.temaService.create(createTemaDto);

  }

  @Get()
  findAll() {

    return this.temaService.findAll();

  }

}