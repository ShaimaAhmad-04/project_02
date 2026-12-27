import { Body, Controller, Delete, Get, Param, Patch, Post, Req } from "@nestjs/common";
import { createBookingDto } from "./dto/createBooking.dto.js";
import { ParseIntPipe } from "../customPipes/ParseInt.Pipe.js";
import { BookingsService } from "./bookings.service.js";
import { updateBookingDto } from "./dto/updateBooking.dto.js";
import type { Request } from "express";

type AuthRequest = Request & { user: { id: number; email: string } };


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
    create(
        @Req() req: AuthRequest,
        @Body() bookingDto: createBookingDto
    ) {
        const userId = req.user.id;

        return this.bookingService.createBooking(bookingDto, userId);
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