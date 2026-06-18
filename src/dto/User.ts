import { IsEmail, IsNotEmpty, IsNumber, IsString, MinLength } from "class-validator";

export class UserDto {
    @IsString()
    @MinLength(3)
    name: string;
    @IsEmail()
    email: string;
    @IsNotEmpty()
    @MinLength(6)
    password: string;
}