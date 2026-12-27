import { Injectable, NestMiddleware, UnauthorizedException } from '@nestjs/common';
import { JwtModule, JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(private readonly jwtService: JwtService,

  ) { }

  async use(req: any, res: any, next: () => void) {
    try {
      const auth = req.headers.authorization
      if (!auth || !auth.startsWith('Bearer '))
        throw new UnauthorizedException("Unauthorized access")


      const token = auth.split(' ')[1]

      const verify = await this.jwtService.verifyAsync(token)

      req.user = verify

      next();
    }
    catch (err) {
      throw new UnauthorizedException("Invalid or expired access token")
    }
  }


}
