import { Column, Entity, OneToMany, PrimaryGeneratedColumn, type Relation } from "typeorm";
import { Booking } from "../../bookings/entity/booking.entity.js";


@Entity('users')
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "varchar", "length": 50, nullable: false })
    name: string

    @Column({ type: "varchar", nullable: false, unique: true })
    email: string

    @Column({ type: "varchar", nullable: false, select: false })
    hashedPassword: string
    
    @Column({ nullable: true, type: "varchar" })
    hashedRefreshToken: string | null

    @OneToMany(() => Booking, (booking) => booking.user)
    bookings: Relation<Booking[]>;
}