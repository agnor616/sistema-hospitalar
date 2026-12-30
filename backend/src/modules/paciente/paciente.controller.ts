import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from "@nestjs/common";
import { PacienteService } from "./paciente.service";
import { CreatePacienteDto } from "./dto/create-paciente.dto";
import { UpdatePacienteDto } from "./dto/update-paciente.dto";
import { Paciente } from "../../entities/paciente.entity";

@Controller("pacientes")
export class PacienteController {
  constructor(private readonly pacienteService: PacienteService) {}

  @Post()
  async create(@Body() createPacienteDto: CreatePacienteDto): Promise<Paciente> {
    return this.pacienteService.create(createPacienteDto);
  }

  @Get()
  async findAll(): Promise<Paciente[]> {
    return this.pacienteService.findAll();
  }

  @Get(":id")
  async findOne(@Param("id") id: string): Promise<Paciente> {
    return this.pacienteService.findOne(Number(id));
  }

  @Patch(":id")
  async update(
    @Param("id") id: string,
    @Body() updatePacienteDto: UpdatePacienteDto,
  ): Promise<Paciente> {
    return this.pacienteService.update(Number(id), updatePacienteDto);
  }

  @Delete(":id")
  async remove(@Param("id") id: string): Promise<{ mensagem: string }> {
    await this.pacienteService.remove(Number(id));
    return { mensagem: "Paciente removido com sucesso" };
  }
}
