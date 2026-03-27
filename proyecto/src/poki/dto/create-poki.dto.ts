import { IsInt,IsPositive,Min,MinLength,IsString } from "class-validator"

export class CreatePokiDto {
    @IsInt()
    @IsPositive()
    @Min(1)
    no:number

    @IsString({message:"el campo name debe ser un string"})
    @MinLength(2)
    name:string
}
