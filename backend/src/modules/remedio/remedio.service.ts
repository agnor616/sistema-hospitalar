import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Remedio } from "../../entities/remedio.entity";
import { CreateRemedioDto } from "./dto/create-remedio.dto";
import { UpdateRemedioDto } from "./dto/update-remedio.dto";

@Injectable()
export class RemedioService {
  constructor(
    @InjectRepository(Remedio)
    private readonly remedioRepository: Repository<Remedio>,
  ) {}

  async create(createRemedioDto: CreateRemedioDto): Promise<Remedio> {
    const existente = await this.remedioRepository.findOne({
      where: {
        nome_comercial: createRemedioDto.nome_comercial,
        nome_generico: createRemedioDto.nome_generico,
      },
    });
    if (existente) {
      throw new BadRequestException("Remédio já cadastrado no sistema");
    }
    const remedio = this.remedioRepository.create(createRemedioDto);
    return this.remedioRepository.save(remedio);
  }

  async findAll(): Promise<Remedio[]> {
    return this.remedioRepository.find({ order: { nome_comercial: "ASC" } });
  }

  async findOne(id: number): Promise<Remedio> {
    const remedio = await this.remedioRepository.findOne({
      where: { id },
    });
    if (!remedio) {
      throw new NotFoundException(`Remédio com ID ${id} não encontrado`);
    }
    return remedio;
  }

  async update(id: number, updateRemedioDto: UpdateRemedioDto): Promise<Remedio> {
    const remedio = await this.findOne(id);
    Object.assign(remedio, updateRemedioDto);
    return this.remedioRepository.save(remedio);
  }

  async remove(id: number): Promise<void> {
    const remedio = await this.findOne(id);
    await this.remedioRepository.remove(remedio);
  }
}
