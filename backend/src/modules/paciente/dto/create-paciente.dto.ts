import {
  IsString,
  IsNotEmpty,
  IsDateString,
  IsOptional,
  MaxLength,
  MinLength,
} from "class-validator";

export class CreatePacienteDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  nome: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(14)
  cpf: string;

  @IsDateString()
  data_nascimento: Date;

  @IsString()
  @IsOptional()
  @MaxLength(20)
  telefone?: string;

  @IsString()
  @IsOptional()
  @MaxLength(50)
  convenio?: string;

  @IsString()
  @IsOptional()
  @MaxLength(200)
  endereco?: string;
}

export class UpdatePacienteDto {
  @IsString()
  @IsOptional()
  @MaxLength(100)
  nome?: string;

  @IsString()
  @IsOptional()
  @MaxLength(14)
  cpf?: string;

  @IsDateString()
  @IsOptional()
  data_nascimento?: Date;

  @IsString()
  @IsOptional()
  @MaxLength(20)
  telefone?: string;

  @IsString()
  @IsOptional()
  @MaxLength(50)
  convenio?: string;

  @IsString()
  @IsOptional()
  @MaxLength(200)
  endereco?: string;
}
