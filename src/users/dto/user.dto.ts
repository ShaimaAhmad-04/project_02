import { IsEmail, IsNotEmpty, IsNumber, IsString, IsStrongPassword, isStrongPassword, MaxLength } from "class-validator";

export class userDTO {

    @IsEmail()
    @IsNotEmpty()
    email: string

    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    name: string;

    @IsStrongPassword()
    password: string
}