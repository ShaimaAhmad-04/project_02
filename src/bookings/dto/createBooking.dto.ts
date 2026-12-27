import { Type } from "class-transformer";
import { IsDate, IsDateString, IsNotEmpty, IsNumber, IsOptional, IsString, isString, IsUUID, MaxLength } from "class-validator";


export class createBookingDto {

    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    customer_name: string;

    @IsNumber()
    user_id:number

    @IsNotEmpty()
    @IsString()
    @MaxLength(100)
    title: string;

    @IsDateString() 
    date: Date;

    @IsOptional()
    @IsString()
    @MaxLength(20)
    status?: string;


}