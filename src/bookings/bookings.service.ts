import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Booking } from './entity/booking.entity.js';
import { Repository } from 'typeorm';
import { NotFoundError } from 'rxjs';
import { createBookingDto } from './dto/createBooking.dto.js';
import { updateBookingDto } from './dto/updateBooking.dto.js';

@Injectable()
export class BookingsService {

    constructor(@InjectRepository(Booking) private readonly bookingRepository: Repository<Booking>) { }

    async findAll() {

        return await this.bookingRepository.find()
    }

    async findById(id: number) {

        const booking = await this.bookingRepository.findOneBy({
            id: id
        })
        if (!booking) {
            throw new NotFoundException("Booking not found")
        }
        else return booking
    }
    async createBooking(dto: createBookingDto) {
        //DONT FORGET TO GET ID FROM TOKEN

        const newBooking = this.bookingRepository.create(dto)

        return this.bookingRepository.save(newBooking)
    }

    async updateBooking(id: number, dto: updateBookingDto) {
        const booking = await this.bookingRepository.findBy({ id })
        if (!booking) {
            throw new NotFoundException("Booking not found")
        }
        await this.bookingRepository.update(id, dto)
        return await this.bookingRepository.findOneBy({ id })
    }

    async cancelBooking(id: number) {
        const booking = this.bookingRepository.findBy({ id })
        if (!id)
            throw new NotFoundException("Booking doesn't exist")
        return this.bookingRepository.delete({ id })
    }

}
