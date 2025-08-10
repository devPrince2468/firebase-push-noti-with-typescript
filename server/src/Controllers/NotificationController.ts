import { Request, Response, NextFunction, RequestHandler } from 'express';
import { NotificationService } from '../Services/NotificationService';

const sendToDeviceHandler: RequestHandler = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const { token, title, body, data } = req.body;
        const result = await NotificationService.sendToDevice(token, title, body, data);
        res.status(200).json({ success: true, result });
    } catch (error) {
        next(error);
    }
};
const getTOKEN: RequestHandler = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const result = await NotificationService.getTOKEN();
        res.status(200).json({ success: true, result });
    } catch (error) {
        next(error);
    }
};



export const NotificationController = {
    sendToDeviceHandler,
    getTOKEN
};