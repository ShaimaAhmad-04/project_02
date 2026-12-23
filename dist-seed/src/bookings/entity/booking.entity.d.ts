import { User } from "../../users/entity/user.entity.js";
export declare class Booking {
    id: number;
    customer_name: string;
    title: string;
    date: Date;
    status: string;
    user_id: number;
    user: User;
}
