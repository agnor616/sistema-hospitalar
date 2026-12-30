import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { Prescricao } from "./prescricao.entity";
import { Remedio } from "./remedio.entity";

@Entity("prescricao_remedios")
export class PrescricaoRemedio {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  prescricao_id: number;

  @Column()
  remedio_id: number;

  @Column({ length: 50, nullable: true })
  dosagem: string; // ex: 1 comprimido de 8/8h

  @Column({ length: 50, nullable: true })
  duracao: string; // ex: 7 dias

  @Column({ length: 200, nullable: true })
  via_administracao: string; // ex: oral, endovenosa

  @Column({ length: 200, nullable: true })
  instrucoes: string;

  @ManyToOne(() => Prescricao, (prescricao) => prescricao.remedios)
  @JoinColumn({ name: "prescricao_id" })
  prescricao: Prescricao;

  @ManyToOne(() => Remedio, (remedio) => remedio.prescricoes_remedio)
  @JoinColumn({ name: "remedio_id" })
  remedio: Remedio;
}
