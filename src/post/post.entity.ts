import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';

import { Usuario } from '../usuario/usuario.entity';
import { Tema } from "../tema/entities/tema.entity";

@Entity()
export class Post {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column('text')
  conteudo!: string;

  @CreateDateColumn()
  criadoEm!: Date;

  @ManyToOne(() => Usuario, (usuario) => usuario.posts)
  usuario!: Usuario;

  @ManyToOne(() => Tema, (tema) => tema.posts)
  tema!: Tema;

}