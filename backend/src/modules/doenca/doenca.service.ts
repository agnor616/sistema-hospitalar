import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Doenca } from "../../entities/doenca.entity";
import { CreateDoencaDto } from "./dto/create-doenca.dto";
import { UpdateDoencaDto } from "./dto/update-doenca.dto";

@Injectable()
export class DoencaService {
  constructor(
    @InjectRepository(Doenca)
    private readonly doencaRepository: Repository<Doenca>,
  ) {}

  async create(createDoencaDto: CreateDoencaDto): Promise<Doenca> {
    const existente = await this.doencaRepository.findOne({
      where: { codigo_cid: createDoencaDto.codigo_cid },
    });
    if (existente) {
      throw new BadRequestException("CID já cadastrado no sistema");
    }
    const doenca = this.doencaRepository.create(createDoencaDto);
    return this.doencaRepository.save(doenca);
  }

  async findAll(): Promise<Doenca[]> {
    return this.doencaRepository.find({ order: { nome: "ASC" } });
  }

  async findOne(id: number): Promise<Doenca> {
    const doenca = await this.doencaRepository.findOne({
      where: { id },
    });
    if (!doenca) {
      throw new NotFoundException(`Doença com ID ${id} não encontrada`);
    }
    return doenca;
  }

  async update(id: number, updateDoencaDto: UpdateDoencaDto): Promise<Doenca> {
    const doenca = await this.findOne(id);
    Object.assign(doenca, updateDoencaDto);
    return this.doencaRepository.save(doenca);
  }

  async remove(id: number): Promise<void> {
    const doenca = await this.findOne(id);
    await this.doencaRepository.remove(doenca);
  }
}
