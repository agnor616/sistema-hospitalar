import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { DatabaseModule } from "./database/database.module";
import { PacienteModule } from "./modules/paciente/paciente.module";
import { DoencaModule } from "./modules/doenca/doenca.module";
import { RemedioModule } from "./modules/remedio/remedio.module";
import { PrescricaoModule } from "./modules/prescricao/prescricao.module";

@Module({
  imports: [
    DatabaseModule,
    PacienteModule,
    DoencaModule,
    RemedioModule,
    PrescricaoModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
