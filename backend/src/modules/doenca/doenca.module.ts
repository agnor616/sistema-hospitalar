import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Doenca } from "../../entities/doenca.entity";
import { DoencaController } from "./doenca.controller";
import { DoencaService } from "./doenca.service";

@Module({
  imports: [TypeOrmModule.forFeature([Doenca])],
  controllers: [DoencaController],
  providers: [DoencaService],
  exports: [DoencaService],
})
export class DoencaModule {}
