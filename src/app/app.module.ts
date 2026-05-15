import { Module, Post } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuarioModule } from '../usuario/usuario.module';
import { AuthModule } from '../auth/auth.module';
import { PostModule } from '../post/post.module';
import { TemaModule } from '../tema/tema.module';

@Module({
  imports: [
    

TypeOrmModule.forRoot({
  type: 'mysql',
  host: 'localhost',
  port: 3306,
  username: 'root',
  password: 'root',
  database: 'usuario_db',
  autoLoadEntities: true,
  synchronize: true,
}),
UsuarioModule,
AuthModule, PostModule, TemaModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
