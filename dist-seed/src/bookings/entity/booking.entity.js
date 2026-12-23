var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "../../users/entity/user.entity.js";
let Booking = class Booking {
    id;
    customer_name;
    title;
    date;
    status;
    user_id;
    user;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], Booking.prototype, "id", void 0);
__decorate([
    Column("varchar", { length: 50, nullable: false }),
    __metadata("design:type", String)
], Booking.prototype, "customer_name", void 0);
__decorate([
    Column("varchar", { length: 100, nullable: false }),
    __metadata("design:type", String)
], Booking.prototype, "title", void 0);
__decorate([
    Column({ type: "timestamp" }),
    __metadata("design:type", Date)
], Booking.prototype, "date", void 0);
__decorate([
    Column("varchar", { length: 20, nullable: false, default: "pending" }),
    __metadata("design:type", String)
], Booking.prototype, "status", void 0);
__decorate([
    Column({ type: "int", nullable: false }),
    __metadata("design:type", Number)
], Booking.prototype, "user_id", void 0);
__decorate([
    ManyToOne(() => User, { onDelete: "CASCADE" }),
    JoinColumn({ name: "user_id" }),
    __metadata("design:type", User)
], Booking.prototype, "user", void 0);
Booking = __decorate([
    Entity('bookings')
], Booking);
export { Booking };
//# sourceMappingURL=booking.entity.js.map