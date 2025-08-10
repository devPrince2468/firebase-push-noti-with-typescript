import express from 'express';
import { NotificationController } from '../Controllers/NotificationController';

export const notificationRouter = express.Router();

notificationRouter.post('/send-to-device', NotificationController.sendToDeviceHandler);
notificationRouter.get('/get-token', NotificationController.getTOKEN);