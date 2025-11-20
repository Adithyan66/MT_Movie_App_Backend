import { Request, Response, NextFunction } from 'express';
import { v4 as uuidv4 } from 'uuid';

interface SessionRequest extends Request {
  sessionId?: string;
}

export const sessionMiddleware = (req: SessionRequest, res: Response, next: NextFunction) => {
  let sessionId = req.cookies?.sessionId;

  if (!sessionId) {
    sessionId = uuidv4();
    res.cookie('sessionId', sessionId, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
      maxAge: 365 * 24 * 60 * 60 * 1000,
    });
  }

  req.sessionId = sessionId;
  next();
};

