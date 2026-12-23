import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../users/entity/user.entity.js';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { loginDto, signupDto } from './dto/auth.dto.js';
import { JwtService } from '@nestjs/jwt';


@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User) private readonly usersRepository: Repository<User>,
        private readonly jwtService: JwtService) { }

    async signUp({ email, name, password }: signupDto) {
        // check if email doesn't exist 
        const exists = await this.usersRepository.findOneBy({ email: email })
        if (exists) {
            throw new ConflictException("Email already in use")
        }

        //create a new user
        const hashedPassword = await bcrypt.hash(password, 12)
        const newUser = await this.usersRepository.create({ email, name, hashedPassword })
        await this.usersRepository.save(newUser)

        const payload = { id: newUser.id, email: newUser.email }
        const accessToken = await this.generateAccessToken(payload)
        const refreshToken = await this.generateRefreshToken(payload)

        return {
            access_token: accessToken,
            refresh_token: refreshToken
        }
    }

    async login({ email, password }: loginDto) {
        //get claimed user 
        const user = await this.usersRepository.createQueryBuilder('user')
            .addSelect('user.hashedpassword')
            .where('user.email = :email', { email })
            .getOne()

        if (!user)
            throw new UnauthorizedException("Invalid credentials")

        const valid = await bcrypt.compare(password, user.hashedPassword)

        if (!valid) {
            throw new UnauthorizedException('Invalid credentials')
        }
        const payload = { id: user.id, email: email }
        const accessToken = await this.generateAccessToken(payload)
        const refreshtoken = await this.generateRefreshToken(payload)

        return {
            access_token: accessToken,
            refresh_token: refreshtoken
        }
    }
    async refresh(token: string) {

        //verfiy token 
        const payload = await this.jwtService.verifyAsync(token, {
            secret: process.env.JWT_REFRESH,
        });
        //find the user in DB
        const user = await this.usersRepository.findOneBy({ id: payload.id })
        if (!user) {
            throw new UnauthorizedException('Invalid refresh token');
        }

        const check = await bcrypt.compare(token, user.hashedRefreshToken)
        if (!check)
            throw new UnauthorizedException('Invalid refresh token');
        const newAccessToken = this.generateAccessToken(payload)
        const newRefreshToken = this.generateRefreshToken(payload)

        return {
            access_token: newAccessToken,
            refresh_token: newRefreshToken
        }
    }

    private generateAccessToken(payload: { id: number, email: string }) {
        return this.jwtService.signAsync({
            id: payload.id,
            email: payload.email,
        });
    }
    private async generateRefreshToken(payload: { id: number, email: string }) {
        const refreshToken = await this.jwtService.signAsync({
            id: payload.id,
            email: payload.email
        },
            {
                expiresIn: '7d',
                secret: process.env.JWT_REFRESH
            },

        );
        const hashedRefreshToken = await bcrypt.hash(refreshToken, 12);

        await this.usersRepository.update(
            payload.id,
            { hashedRefreshToken }
        );

        return refreshToken

    }

}


