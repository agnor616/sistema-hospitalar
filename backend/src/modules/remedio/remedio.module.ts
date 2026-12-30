import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Remedio } from "../../entities/remedio.entity";
import { RemedioController } from "./remedio.controller";
import { RemedioService } from "./remedio.service";

@Module({
  imports: [TypeOrmModule.forFeature([Remedio])],
  controllers: [RemedioController],
  providers: [RemedioService],
  exports: [RemedioService],
})
export class RemedioModule {}
