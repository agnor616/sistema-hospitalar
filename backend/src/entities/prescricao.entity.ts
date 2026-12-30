import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
  CreateDateColumn,
} from "typeorm";
import { Paciente } from "./paciente.entity";
import { Doenca } from "./doenca.entity";
import { PrescricaoRemedio } from "./prescricao-remedio.entity";

@Entity("prescricoes")
export class Prescricao {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  paciente_id: number;

  @Column()
  doenca_id: number;

  @Column({ length: 100, nullable: true })
  medico_responsavel: string;

  @Column({ type: "text", nullable: true })
  observacoes: string;

  @CreateDateColumn()
  data_prescricao: Date;

  @ManyToOne(() => Paciente, (paciente) => paciente.prescricoes)
  @JoinColumn({ name: "paciente_id" })
  paciente: Paciente;

  @ManyToOne(() => Doenca, (doenca) => doenca.prescricoes)
  @JoinColumn({ name: "doenca_id" })
  doenca: Doenca;

  @OneToMany(() => PrescricaoRemedio, (pr) => pr.prescricao)
  remedios: PrescricaoRemedio[];
}
