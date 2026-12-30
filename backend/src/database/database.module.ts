import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Paciente } from "../entities/paciente.entity";
import { Doenca } from "../entities/doenca.entity";
import { Remedio } from "../entities/remedio.entity";
import { Prescricao } from "../entities/prescricao.entity";
import { PrescricaoRemedio } from "../entities/prescricao-remedio.entity";

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: "better-sqlite3",
      database: "hospital.db",
      entities: [Paciente, Doenca, Remedio, Prescricao, PrescricaoRemedio],
      synchronize: true,
      logging: false,
    }),
    TypeOrmModule.forFeature([
      Paciente,
      Doenca,
      Remedio,
      Prescricao,
      PrescricaoRemedio,
    ]),
  ],
})
export class DatabaseModule {}
