import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
} from "typeorm";
import { Prescricao } from "./prescricao.entity";

@Entity("doencas")
export class Doenca {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 10, unique: true })
  codigo_cid: string; // ex: E11, I10, J45

  @Column({ length: 150 })
  nome: string;

  @Column({ length: 50, nullable: true })
  categoria: string;

  @Column({ length: 300, nullable: true })
  descricao: string;

  @OneToMany(() => Prescricao, (prescricao) => prescricao.doenca)
  prescricoes: Prescricao[];
}
