import { Body, Controller, Post } from '@nestjs/common';
import { loginDto, refreshDto, signupDto } from './dto/auth.dto.js';
import { AuthService } from './auth.service.js';

@Controller('auth')
export class AuthController {
    constructor(private readonly authSerivce: AuthService) { }

    @Post('/SignUp')
    signup(@Body() signupDto: signupDto) {
        return this.authSerivce.signUp(signupDto)
    }
    @Post('/login')
    login(@Body() loginDto: loginDto) {
        return this.authSerivce.login(loginDto)
    }
    @Post('/refresh')
    refresh(@Body() refreshDto: refreshDto) {
        //extract token
        const token = refreshDto.refreshToken.split(' ')[1]
        return this.authSerivce.refresh(token)
    }
}
