import { HttpException, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Booking } from './entity/booking.entity.js';
import { Repository } from 'typeorm';
import { NotFoundError } from 'rxjs';
import { createBookingDto } from './dto/createBooking.dto.js';
import { updateBookingDto } from './dto/updateBooking.dto.js';

@Injectable()
export class BookingsService {

    constructor(@InjectRepository(Booking) private readonly bookingRepository: Repository<Booking>) { }
    private readonly logger = new Logger(BookingsService.name)

    async findAll() {
        try {
            return await this.bookingRepository.find()
        }
        catch (err) {
            if (!(err instanceof HttpException)) {
                this.logger.error('Unexpected error during fetch',
                    err instanceof Error ? err.stack : String(err))
            }
            throw err
        }
    }

    async findById(id: number) {
        try {
            const booking = await this.bookingRepository.findOneBy({
                id: id
            })
            if (!booking) {
                throw new NotFoundException("Booking not found")
            }
            return booking
        }
        catch (err) {
            if (!(err instanceof HttpException)) {
                this.logger.error('Unexpected error during fetch',
                    err instanceof Error ? err.stack : String(err))
            }
            throw err
        }
    }
    async createBooking(dto: createBookingDto, userId: number) {
        try {
            const newBooking = this.bookingRepository.create({ ...dto, user: { id: userId } })

            return await this.bookingRepository.save(newBooking)
        }
        catch (err) {
            if (!(err instanceof HttpException)) {
                this.logger.error('Unexpected error during creating',
                    err instanceof Error ? err.stack : String(err))
            }
            throw err
        }
    }

    async updateBooking(id: number, dto: updateBookingDto) {
        try {
            const booking = await this.bookingRepository.findOneBy({ id })
            if (!booking) {
                throw new NotFoundException("Booking not found")
            }
            await this.bookingRepository.update(id, dto)
            return await this.bookingRepository.findOneBy({ id })
        }
        catch (err) {
            if (!(err instanceof HttpException)) {
                this.logger.error('Unexpected error during update',
                    err instanceof Error ? err.stack : String(err))
            }
            throw err
        }
    }

    async cancelBooking(id: number) {
        try {
            const booking = await this.bookingRepository.findOneBy({ id })
            if (booking)
                throw new NotFoundException("Booking doesn't exist")
            await this.bookingRepository.delete({ id })
            return { message: "Booking cancelled successfully" }
        }
        catch (err) {
            if (!(err instanceof HttpException)) {
                this.logger.error(
                    'Unexpected error while cancelling booking',
                    err instanceof Error ? err.stack : String(err)
                );
            }
            throw err
        }
    }

}
