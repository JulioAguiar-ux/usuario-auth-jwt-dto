import { Post } from './../../post/post.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,

} from "typeorm";



@Entity()
export class Tema {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  descricao!: string;

  @OneToMany(() => Post, (post) => post.tema)
  posts!: Post[];

}
