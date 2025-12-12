import { IsIn, IsOptional, IsString } from "class-validator";

export class SearchDto{

    @IsString()
    @IsOptional()
    nome?: string

    @IsString()
    @IsIn(['ASC', 'DESC'])
    @IsOptional()
    ordem?: 'ASC' | 'DESC'

    @IsString()
    @IsOptional()
    cpf?: string

    @IsString()
    @IsOptional()
    cnpj?: string

    @IsString()
    @IsOptional()
    nickname?: string
}