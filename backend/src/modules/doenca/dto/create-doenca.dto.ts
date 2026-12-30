import {
  IsString,
  IsNotEmpty,
  MaxLength,
  IsOptional,
} from "class-validator";

export class CreateDoencaDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(10)
  codigo_cid: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  nome: string;

  @IsString()
  @IsOptional()
  @MaxLength(50)
  categoria?: string;

  @IsString()
  @IsOptional()
  @MaxLength(300)
  descricao?: string;
}

export class UpdateDoencaDto {
  @IsString()
  @IsOptional()
  @MaxLength(10)
  codigo_cid?: string;

  @IsString()
  @IsOptional()
  @MaxLength(150)
  nome?: string;

  @IsString()
  @IsOptional()
  @MaxLength(50)
  categoria?: string;

  @IsString()
  @IsOptional()
  @MaxLength(300)
  descricao?: string;
}
