import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";
import { Prescricao } from "./prescricao.entity";

@Entity("pacientes")
export class Paciente {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  nome: string;

  @Column({ length: 14, unique: true })
  cpf: string;

  @Column("date")
  data_nascimento: Date;

  @Column({ length: 20, nullable: true })
  telefone: string;

  @Column({ length: 50, nullable: true })
  convenio: string;

  @Column({ length: 200, nullable: true })
  endereco: string;

  @CreateDateColumn()
  criado_em: Date;

  @UpdateDateColumn()
  atualizado_em: Date;

  @OneToMany(() => Prescricao, (prescricao) => prescricao.paciente)
  prescricoes: Prescricao[];
}
