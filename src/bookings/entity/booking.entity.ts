import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, type Relation } from "typeorm";
import { User } from "../../users/entity/user.entity.js";

@Entity('bookings')
export class Booking {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column("varchar", { length: 50, nullable: false })
    customer_name!: string;

    @Column("varchar", { length: 100, nullable: false })
    title: string;

    @Column({ type: "timestamp" })
    date: Date;

    @Column("varchar", { length: 20, nullable: false, default: "pending" })
    status: string;

    @ManyToOne(() => User, (user) => user.bookings, { onDelete: "CASCADE" })
    @JoinColumn({ name: "user_id" })
    user: Relation<User>;
}