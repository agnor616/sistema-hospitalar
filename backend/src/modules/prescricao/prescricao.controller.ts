import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Query,
} from "@nestjs/common";
import { PrescricaoService } from "./prescricao.service";
import { CreatePrescricaoDto } from "./dto/create-prescricao.dto";
import { Prescricao } from "../../entities/prescricao.entity";

@Controller("prescricoes")
export class PrescricaoController {
  constructor(private readonly prescricaoService: PrescricaoService) {}

  @Post()
  async create(@Body() createPrescricaoDto: CreatePrescricaoDto): Promise<Prescricao> {
    return this.prescricaoService.create(createPrescricaoDto);
  }

  @Get()
  async findAll(): Promise<Prescricao[]> {
    return this.prescricaoService.findAll();
  }

  @Get("paciente/:pacienteId")
  async findByPaciente(@Param("pacienteId") pacienteId: string): Promise<Prescricao[]> {
    return this.prescricaoService.findByPaciente(Number(pacienteId));
  }

  @Get(":id")
  async findOne(@Param("id") id: string): Promise<Prescricao> {
    return this.prescricaoService.findOne(Number(id));
  }

  @Delete(":id")
  async remove(@Param("id") id: string): Promise<{ mensagem: string }> {
    await this.prescricaoService.remove(Number(id));
    return { mensagem: "Prescrição removida com sucesso" };
  }
}
