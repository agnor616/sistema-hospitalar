import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from "@nestjs/common";
import { DoencaService } from "./doenca.service";
import { CreateDoencaDto } from "./dto/create-doenca.dto";
import { UpdateDoencaDto } from "./dto/update-doenca.dto";
import { Doenca } from "../../entities/doenca.entity";

@Controller("doencas")
export class DoencaController {
  constructor(private readonly doencaService: DoencaService) {}

  @Post()
  async create(@Body() createDoencaDto: CreateDoencaDto): Promise<Doenca> {
    return this.doencaService.create(createDoencaDto);
  }

  @Get()
  async findAll(): Promise<Doenca[]> {
    return this.doencaService.findAll();
  }

  @Get(":id")
  async findOne(@Param("id") id: string): Promise<Doenca> {
    return this.doencaService.findOne(Number(id));
  }

  @Patch(":id")
  async update(
    @Param("id") id: string,
    @Body() updateDoencaDto: UpdateDoencaDto,
  ): Promise<Doenca> {
    return this.doencaService.update(Number(id), updateDoencaDto);
  }

  @Delete(":id")
  async remove(@Param("id") id: string): Promise<{ mensagem: string }> {
    await this.doencaService.remove(Number(id));
    return { mensagem: "Doença removida com sucesso" };
  }
}
