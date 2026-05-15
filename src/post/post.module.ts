import { Module } from '@nestjs/common';

import { TypeOrmModule } from '@nestjs/typeorm';

import { PostService } from './post.service';

import { PostController } from './post.controller';

import { Post } from './post.entity';

import { UsuarioModule } from '../usuario/usuario.module';

import { Tema } from '../tema/entities/tema.entity';

@Module({

  imports: [

    TypeOrmModule.forFeature([
      Post,
      Tema,
    ]),

    UsuarioModule,

  ],

  controllers: [PostController],

  providers: [PostService],

})
export class PostModule {}