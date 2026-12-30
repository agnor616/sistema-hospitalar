import {
  IsString,
  IsOptional,
  MaxLength,
} from "class-validator";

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
