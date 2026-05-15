import {
  Controller,
  Post,
  Body,
  Get,
  Req,
  UseGuards,
} from '@nestjs/common';

import { AuthGuard } from '@nestjs/passport';

import { PostService } from './post.service';

@Controller('post')
export class PostController {

  constructor(
    private readonly postService: PostService,
  ) {}

  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(
    @Body() body: any,
    @Req() req: any,
  ) {

    return this.postService.create(
      body.conteudo,
      req.user.id,
      body.temaId,
    );

  }

  @Get()
  findAll() {

    return this.postService.findAll();

  }

}