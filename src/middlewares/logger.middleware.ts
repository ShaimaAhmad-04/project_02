import { Injectable, NestMiddleware } from "@nestjs/common";
import { NextFunction, Request, Response } from "express";


export function LoggerMiddleware(req: Request, res: Response, next: NextFunction) {
    console.log(`Date: ${new Date().toISOString()} | Method: ${req.method} | URL: ${req.originalUrl}`);
    next()

}