import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  MaxLength,
} from "class-validator";

export class ItemRemedioDto {
  @IsNumber()
  remedio_id: number;

  @IsString()
  @IsOptional()
  @MaxLength(50)
  dosagem?: string;

  @IsString()
  @IsOptional()
  @MaxLength(50)
  duracao?: string;

  @IsString()
  @IsOptional()
  @MaxLength(200)
  via_administracao?: string;

  @IsString()
  @IsOptional()
  @MaxLength(200)
  instrucoes?: string;
}

export class CreatePrescricaoDto {
  @IsNumber()
  paciente_id: number;

  @IsNumber()
  doenca_id: number;

  @IsString()
  @IsOptional()
  @MaxLength(100)
  medico_responsavel?: string;

  @IsString()
  @IsOptional()
  @MaxLength(500)
  observacoes?: string;

  @IsOptional()
  remedios?: ItemRemedioDto[];
}
