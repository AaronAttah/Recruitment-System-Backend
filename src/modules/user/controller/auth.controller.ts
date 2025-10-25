import { Request, Response, NextFunction } from 'express';
import { UserService } from '../service/user.service';
// import { signJwt } from '../../../utils/jwt';

const userService = new UserService();

export async function signup(req: Request, res: Response, next: NextFunction) {
  try {
    const user = await userService.signup(req.body);
    // const token = signJwt({ sub: user.id, email: user.email });
    res.status(201).json({
      user: { id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName },
      // token,
    });
  } catch (err) {
    next(err);
  }
}

export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const { email, password } = req.body as { email: string; password: string };
    const user = await userService.validateCredentials(email, password);
    if (!user) {
      const error: any = new Error('Invalid email or password');
      error.status = 401;
      throw error;
    }
    // const token = signJwt({ sub: user.id, email: user.email });
    res.json({
      user: { id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName },
      // token,
    });
  } catch (err) {
    next(err);
  }
}




