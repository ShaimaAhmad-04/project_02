import { BookingDto } from "./dto/booking.dto.js";
export declare class BookingsController {
    getBookingById(id?: number): string;
    user: any;
    createBooking(bookingDto: BookingDto): string;
}
