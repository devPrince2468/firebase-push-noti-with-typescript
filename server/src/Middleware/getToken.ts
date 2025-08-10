import { promises as fs } from 'fs';  // Use fs.promises for async/await
import path from 'path';
import { google } from 'googleapis';  // Import googleapis

const SCOPES = ['https://www.googleapis.com/auth/firebase.messaging'];  // Define SCOPES

// Function to get access token using JWT
export const getAccessToken = async () => {
    return new Promise(function (resolve, reject) {
        fs.readFile(path.join(__dirname, '../../public/push-noti-demo.json'), 'utf8').then((data) => {
            const keyData = JSON.parse(data);
            const jwtClient = new google.auth.JWT(
                keyData.client_email,
                undefined,
                keyData.private_key,
                SCOPES,
                undefined
            );
            jwtClient.authorize(function (err, tokens) {
                if (err) {
                    reject(err);
                    return;
                }
                if (tokens && tokens.access_token) {
                    console.log("tokens.access_token", tokens.access_token);

                    resolve(tokens.access_token);
                } else {
                    reject("");
                }
            });
        }).catch(err => {
            reject(err);
        });
    });
}
