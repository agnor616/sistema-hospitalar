import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Paciente } from "../../entities/paciente.entity";
import { CreatePacienteDto } from "./dto/create-paciente.dto";
import { UpdatePacienteDto } from "./dto/update-paciente.dto";

@Injectable()
export class PacienteService {
  constructor(
    @InjectRepository(Paciente)
    private readonly pacienteRepository: Repository<Paciente>,
  ) {}

  async create(createPacienteDto: CreatePacienteDto): Promise<Paciente> {
    const existente = await this.pacienteRepository.findOne({
      where: { cpf: createPacienteDto.cpf },
    });
    if (existente) {
      throw new BadRequestException("CPF já cadastrado no sistema");
    }
    const paciente = this.pacienteRepository.create(createPacienteDto);
    return this.pacienteRepository.save(paciente);
  }

  async findAll(): Promise<Paciente[]> {
    return this.pacienteRepository.find({
      order: { criado_em: "DESC" },
    });
  }

  async findOne(id: number): Promise<Paciente> {
    const paciente = await this.pacienteRepository.findOne({
      where: { id },
      relations: {
        prescricoes: {
          doenca: true,
          remedios: {
            remedio: true,
          },
        },
      },
    });
    if (!paciente) {
      throw new NotFoundException(`Paciente com ID ${id} não encontrado`);
    }
    return paciente;
  }

  async update(id: number, updatePacienteDto: UpdatePacienteDto): Promise<Paciente> {
    const paciente = await this.findOne(id);
    if (updatePacienteDto.cpf) {
      const cpfExistente = await this.pacienteRepository.findOne({
        where: { cpf: updatePacienteDto.cpf },
      });
      if (cpfExistente && cpfExistente.id !== id) {
        throw new BadRequestException("CPF já cadastrado para outro paciente");
      }
    }
    Object.assign(paciente, updatePacienteDto);
    return this.pacienteRepository.save(paciente);
  }

  async remove(id: number): Promise<void> {
    const paciente = await this.findOne(id);
    await this.pacienteRepository.remove(paciente);
  }
}
