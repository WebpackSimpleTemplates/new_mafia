import { Request, Response } from "express";

export type Handler = (req: Request<{ gameId: number } & { [key: string]: string | undefined }>, res: Response, next: () => void) => void;