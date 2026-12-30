import {
  IsString,
  IsOptional,
  MaxLength,
  IsDateString,
} from "class-validator";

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
