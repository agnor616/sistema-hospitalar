import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Prescricao } from "../../entities/prescricao.entity";
import { PrescricaoRemedio } from "../../entities/prescricao-remedio.entity";
import { Paciente } from "../../entities/paciente.entity";
import { Doenca } from "../../entities/doenca.entity";
import { Remedio } from "../../entities/remedio.entity";
import { CreatePrescricaoDto } from "./dto/create-prescricao.dto";

@Injectable()
export class PrescricaoService {
  constructor(
    @InjectRepository(Prescricao)
    private readonly prescricaoRepository: Repository<Prescricao>,
    @InjectRepository(PrescricaoRemedio)
    private readonly prescricaoRemedioRepository: Repository<PrescricaoRemedio>,
    @InjectRepository(Paciente)
    private readonly pacienteRepository: Repository<Paciente>,
    @InjectRepository(Doenca)
    private readonly doencaRepository: Repository<Doenca>,
    @InjectRepository(Remedio)
    private readonly remedioRepository: Repository<Remedio>,
  ) {}

  async create(createPrescricaoDto: CreatePrescricaoDto): Promise<Prescricao> {
    // Verifica se o paciente existe
    const paciente = await this.pacienteRepository.findOne({
      where: { id: createPrescricaoDto.paciente_id },
    });
    if (!paciente) {
      throw new NotFoundException(
        `Paciente com ID ${createPrescricaoDto.paciente_id} não encontrado`,
      );
    }

    // Verifica se a doença existe
    const doenca = await this.doencaRepository.findOne({
      where: { id: createPrescricaoDto.doenca_id },
    });
    if (!doenca) {
      throw new NotFoundException(
        `Doença com ID ${createPrescricaoDto.doenca_id} não encontrada`,
      );
    }

    // Cria a prescrição
    const prescricao = this.prescricaoRepository.create({
      paciente_id: createPrescricaoDto.paciente_id,
      doenca_id: createPrescricaoDto.doenca_id,
      medico_responsavel: createPrescricaoDto.medico_responsavel,
      observacoes: createPrescricaoDto.observacoes,
    });
    const prescricaoSalva = await this.prescricaoRepository.save(prescricao);

    // Adiciona os remédios à prescrição
    if (createPrescricaoDto.remedios && createPrescricaoDto.remedios.length > 0) {
      for (const item of createPrescricaoDto.remedios) {
        const remedio = await this.remedioRepository.findOne({
          where: { id: item.remedio_id },
        });
        if (!remedio) {
          throw new NotFoundException(
            `Remédio com ID ${item.remedio_id} não encontrado`,
          );
        }
        const prescricaoRemedio = this.prescricaoRemedioRepository.create({
          prescricao_id: prescricaoSalva.id,
          remedio_id: item.remedio_id,
          dosagem: item.dosagem,
          duracao: item.duracao,
          via_administracao: item.via_administracao,
          instrucoes: item.instrucoes,
        });
        await this.prescricaoRemedioRepository.save(prescricaoRemedio);
      }
    }

    return this.findOne(prescricaoSalva.id);
  }

  async findAll(): Promise<Prescricao[]> {
    return this.prescricaoRepository.find({
      order: { data_prescricao: "DESC" },
      relations: {
        paciente: true,
        doenca: true,
        remedios: {
          remedio: true,
        },
      },
    });
  }

  async findOne(id: number): Promise<Prescricao> {
    const prescricao = await this.prescricaoRepository.findOne({
      where: { id },
      relations: {
        paciente: true,
        doenca: true,
        remedios: {
          remedio: true,
        },
      },
    });
    if (!prescricao) {
      throw new NotFoundException(`Prescrição com ID ${id} não encontrada`);
    }
    return prescricao;
  }

  async findByPaciente(pacienteId: number): Promise<Prescricao[]> {
    return this.prescricaoRepository.find({
      where: { paciente_id: pacienteId },
      order: { data_prescricao: "DESC" },
      relations: {
        doenca: true,
        remedios: {
          remedio: true,
        },
      },
    });
  }

  async remove(id: number): Promise<void> {
    const prescricao = await this.findOne(id);
    // Remove os itens de remédio primeiro
    await this.prescricaoRemedioRepository.delete({ prescricao_id: id });
    await this.prescricaoRepository.remove(prescricao);
  }
}
