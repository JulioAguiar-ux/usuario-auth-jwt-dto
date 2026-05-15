import { Entity, PrimaryGeneratedColumn, Column, OneToMany} from 'typeorm';
import { Post } from '../post/post.entity';

@Entity()
export class Usuario {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  nome!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  senha!: string;

@Column({ nullable: true })
bio!: string;

@Column({ nullable: true })
avatar!: string;

@OneToMany(() => Post, (post) => post.usuario)
posts!: Post[];

}