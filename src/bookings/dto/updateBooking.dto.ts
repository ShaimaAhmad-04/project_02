import { createBookingDto } from "./createBooking.dto.js";
import { PartialType } from '@nestjs/mapped-types';


export class updateBookingDto extends PartialType(createBookingDto) { }