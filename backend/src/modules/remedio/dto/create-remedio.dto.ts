import {
  IsString,
  IsNotEmpty,
  MaxLength,
  IsOptional,
} from "class-validator";

export class CreateRemedioDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  nome_comercial: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  nome_generico: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  principio_ativo: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  dosagem_padrao: string;

  @IsString()
  @IsOptional()
  @MaxLength(100)
  laboratorio?: string;

  @IsString()
  @IsOptional()
  @MaxLength(50)
  tipo?: string;
}

export class UpdateRemedioDto {
  @IsString()
  @IsOptional()
  @MaxLength(100)
  nome_comercial?: string;

  @IsString()
  @IsOptional()
  @MaxLength(100)
  nome_generico?: string;

  @IsString()
  @IsOptional()
  @MaxLength(100)
  principio_ativo?: string;

  @IsString()
  @IsOptional()
  @MaxLength(50)
  dosagem_padrao?: string;

  @IsString()
  @IsOptional()
  @MaxLength(100)
  laboratorio?: string;

  @IsString()
  @IsOptional()
  @MaxLength(50)
  tipo?: string;
}
