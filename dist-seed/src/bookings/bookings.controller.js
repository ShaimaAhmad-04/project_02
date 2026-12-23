var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { BookingDto } from "./dto/booking.dto.js";
import { ParseIntPipe } from "../customPipes/ParseInt.Pipe.js";
let BookingsController = class BookingsController {
    getBookingById(id) {
        return `Booking details for ID: ${id}`;
    }
    user;
    createBooking(bookingDto) {
        return `Booking created with details: ${JSON.stringify(bookingDto)}`;
    }
};
__decorate([
    Get(['', '/:id']),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], BookingsController.prototype, "getBookingById", null);
__decorate([
    Post('/create'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BookingDto]),
    __metadata("design:returntype", void 0)
], BookingsController.prototype, "createBooking", null);
BookingsController = __decorate([
    Controller('/booking')
], BookingsController);
export { BookingsController };
//# sourceMappingURL=bookings.controller.js.map