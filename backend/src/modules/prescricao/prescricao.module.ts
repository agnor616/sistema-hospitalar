import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Prescricao } from "../../entities/prescricao.entity";
import { PrescricaoRemedio } from "../../entities/prescricao-remedio.entity";
import { Paciente } from "../../entities/paciente.entity";
import { Doenca } from "../../entities/doenca.entity";
import { Remedio } from "../../entities/remedio.entity";
import { PrescricaoController } from "./prescricao.controller";
import { PrescricaoService } from "./prescricao.service";

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Prescricao,
      PrescricaoRemedio,
      Paciente,
      Doenca,
      Remedio,
    ]),
  ],
  controllers: [PrescricaoController],
  providers: [PrescricaoService],
  exports: [PrescricaoService],
})
export class PrescricaoModule {}
