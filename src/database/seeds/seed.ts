
import { dataSource } from '../../../typeorm.config.js';
import { User } from '../../users/entity/user.entity.js';
import { Booking } from '../../bookings/entity/booking.entity.js';
import * as bcrypt from 'bcrypt';

async function seed() {
    await dataSource.initialize()
    console.log("Database connected ")

    const userRepository = dataSource.getRepository(User);
    const users = [
        {
            name: 'Shaima',
            email: 'shaima@example.com',
            hashedPassword: await bcrypt.hash('Password123!', 10),
        },
        {
            name: 'Ahmad',
            email: 'ahmad@example.com',
            hashedPassword: await bcrypt.hash('Password123!', 10),
        },
    ];
    await userRepository.save(users)


    const bookingRepository = dataSource.getRepository(Booking);
    const bookings = [
        {
            customer_name: 'Sara',
            title: 'Hair appointment',
            date: new Date('2027-01-10T10:00:00'),
            status: 'pending',
            user: users[0],
        },
        {
            customer_name: 'Omar',
            title: 'Consultation',
            date: new Date('2027-01-11T14:00:00'),
            status: 'confirmed',
            user: users[1],
        },
    ];
    await bookingRepository.save(bookings)

    console.log("Data seeded ! ")

}

seed().catch((error) => {
    console.error("seeding failed:", error)
    process.exitCode = 1
}).finally(async () => {
    await dataSource.destroy()
})

