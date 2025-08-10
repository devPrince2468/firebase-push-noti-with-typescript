import { Message } from 'firebase-admin/messaging';
import { messaging } from '../Config/firebase';
import { getAccessToken } from '../Middleware/getToken';
import axios from 'axios';


export class NotificationService {
    static async sendToDevice(token: string, title: string, body: string, data?: Record<string, string>) {
        const message = {
            message: {
                token,
                notification: {
                    title,
                    body,
                },
                data,
            }
        };

        console.dir(message);


        const config = {
            method: 'post',
            maxBodyLength: Infinity,
            url: 'https://fcm.googleapis.com/v1/projects/push-noti-demo-74429/messages:send',
            headers: {
                'Authorization': `Bearer ${await getAccessToken()}`,
                'Content-Type': 'application/json',
            },
            data: JSON.stringify(message),
        };

        try {
            const response = await axios.request(config);
            console.log('Successfully sent message:', response.data);
            return response.data;
        } catch (error) {
            console.error('Error sending message:', error);
            throw error;
        }
    }

    static async getTOKEN() {
        try {
            const response = await getAccessToken();
            console.log('Successfully sent message:', response);
            return response;
        } catch (error) {
            console.error('Error sending message:', error);
            throw error;
        }
    }
}