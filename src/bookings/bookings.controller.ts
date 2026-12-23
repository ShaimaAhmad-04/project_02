import { Body, Controller, Delete, Get, Inject, Param, Patch, Post } from "@nestjs/common";
import { createBookingDto } from "./dto/createBooking.dto.js";
import { ParseIntPipe } from "../customPipes/ParseInt.Pipe.js";
import { BookingsService } from "./bookings.service.js";
import { updateBookingDto } from "./dto/updateBooking.dto.js";

@Controller('/booking')
export class BookingsController {
    constructor(private readonly bookingService: BookingsService) { }


    @Get(['', '/:id'])
    find(@Param('id', ParseIntPipe) id?: number) {
        if (!id)
            return this.bookingService.findAll()
        else return this.bookingService.findById(id)
    }
    @Post('/create')
    create(@Body() bookingDto: createBookingDto) {
        return this.bookingService.createBooking(bookingDto);
    }

    @Patch('/:id')
    update(@Param('id', ParseIntPipe) id: number, @Body() updateDto: updateBookingDto) {
        return this.bookingService.updateBooking(id, updateDto)
    }

    @Delete('/:id')
    delete(@Param('id', ParseIntPipe) id: number) {
        return this.bookingService.cancelBooking(id)
    }
}