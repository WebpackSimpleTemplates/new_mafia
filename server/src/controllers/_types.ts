import { Request, Response } from "express";

export type Handler = (req: Request<{ gameId: number }>, res: Response, next: () => void) => void;