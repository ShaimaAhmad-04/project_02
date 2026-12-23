import { IsEmail, IsNotEmpty, IsString, IsStrongPassword, MaxLength, min } from "class-validator";

export class signupDto {
  @IsEmail()
  email: string

  @IsStrongPassword()
  password: string

  @IsString()
  @MaxLength(50)
  @IsNotEmpty()
  name: string

}

export class loginDto {
  @IsEmail()
  email: string;

  @IsString()
  password: string;
}

export class refreshDto {
  @IsString()
  refreshToken: string;
}