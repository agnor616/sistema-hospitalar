import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from "@nestjs/common";
import { RemedioService } from "./remedio.service";
import { CreateRemedioDto } from "./dto/create-remedio.dto";
import { UpdateRemedioDto } from "./dto/update-remedio.dto";
import { Remedio } from "../../entities/remedio.entity";

@Controller("remedios")
export class RemedioController {
  constructor(private readonly remedioService: RemedioService) {}

  @Post()
  async create(@Body() createRemedioDto: CreateRemedioDto): Promise<Remedio> {
    return this.remedioService.create(createRemedioDto);
  }

  @Get()
  async findAll(): Promise<Remedio[]> {
    return this.remedioService.findAll();
  }

  @Get(":id")
  async findOne(@Param("id") id: string): Promise<Remedio> {
    return this.remedioService.findOne(Number(id));
  }

  @Patch(":id")
  async update(
    @Param("id") id: string,
    @Body() updateRemedioDto: UpdateRemedioDto,
  ): Promise<Remedio> {
    return this.remedioService.update(Number(id), updateRemedioDto);
  }

  @Delete(":id")
  async remove(@Param("id") id: string): Promise<{ mensagem: string }> {
    await this.remedioService.remove(Number(id));
    return { mensagem: "Remédio removido com sucesso" };
  }
}
