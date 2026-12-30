import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
} from "typeorm";
import { PrescricaoRemedio } from "./prescricao-remedio.entity";

@Entity("remedios")
export class Remedio {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  nome_comercial: string;

  @Column({ length: 100 })
  nome_generico: string;

  @Column({ length: 100 })
  principio_ativo: string;

  @Column({ length: 50 })
  dosagem_padrao: string; // ex: 500mg, 10ml

  @Column({ length: 100, nullable: true })
  laboratorio: string;

  @Column({ length: 50, nullable: true })
  tipo: string; // ex: comprimido, xarope, injetável

  @OneToMany(() => PrescricaoRemedio, (pr) => pr.remedio)
  prescricoes_remedio: PrescricaoRemedio[];
}
