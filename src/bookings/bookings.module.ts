import { Module } from '@nestjs/common';
import { BookingsService } from './bookings.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Booking } from './entity/booking.entity.js';
import { BookingsController } from './bookings.controller.js';

@Module({
  imports: [TypeOrmModule.forFeature([Booking]),
  ],
  providers: [BookingsService],
  controllers: [BookingsController]
})
export class BookingsModule {

}
