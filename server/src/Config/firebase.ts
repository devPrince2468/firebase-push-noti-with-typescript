import { initializeApp, cert, ServiceAccount } from 'firebase-admin/app';
import { getMessaging } from 'firebase-admin/messaging';


const serviceAccount: ServiceAccount = {
    "projectId": "push-noti-demo-74429",
    "privateKey": "-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQDDPlRpbsQ5DYvK\nuYepGBhTXCntsHCV6D0y4pJn4nIRtjUZpkKaZMzkJvNo0etJjIa9mK8tqdrvOTkj\nX09WMyU0Soh8NcevsR1893Biva/TZVWSxOPIMDgvJfwtx6BLViLYrzSttORS9Upo\nm8JRsN6+omfLxj+3+yoXFX+SToOoL1YhYTLGlSKJnCKkTmvyW2r8NGgDtGue+txh\nnTsGJsWSufXjDhxwBEZnyfM43iM09K+DHnblTuyX9/s/ElZ/ENOVLzeiMMYNWzEK\nOuW7gCuPIF9ZPJvVejw9NuYn9rSOMpWW4wvi2rfP5mTX39cqcih8mD0hszQgaksH\n1z4O8xz1AgMBAAECggEAHkGOezg7GExNGYFe0Il3W5Owu7DYAaMXuMb7wTWKT8xY\ntjzZnWt5hPG0Ts4ZFDC+wKrkmsLztpa7kAu5E7ahUVUriXQcGdHsq+z8cZDLqorN\nlA0G74LpcgUE62NAJ+yVQdcE5tZde62fdk6M8nPiUNCCHUX/odc+Uo12U4nvRSSr\nQGP9P4mkyZQcO2XDe5XBjc0+9WwiirqHxtoCMuztNOktArYGSf5D0evK5yi3oOi/\nEfHei1pDVlrLMaQbB5ELZtBbBVzc47xUZatXJmD9+Zcp8TIkbVC5by3lfhTC3J1H\nlHFSJJMmW1Ke5fdUm/CXOcO69AOL4+40AzM5py0rgQKBgQDy7iwTBdWVgfrFw4M1\nDFuggM0DelaTX/+vZUY1lOYVsWY4NjdpZWFd8ytawjIv1oyTL1mfo1V6UHhL3w6q\nLQxD32kHQVeya8nSHLWeqhLeDDBi00SqQ0ckNfCMV5m88o7VSVwqNFtAz67ZOpad\nTGynOHYSsfxE2jVBcLU7hdMdfQKBgQDNv2BWacMsJ5Hj/7KKP5puVlRrBekwS/X4\na4HYptBcwJldL7yPWSqtKh44zhktTajxaGovWYwuz3X3dJnJq1lIOiqRBzcxQls5\nKwghao32Ox6uX40geCg8be8Eg8dQ5/ZS3K28U+wu8q53Ibd3ShPxutVRQuJkwEGK\nnRnSR5322QKBgQCP95RJJcEBHIm4X/jHHG7EvPBCqmLabh8CHBuyr2531q1EjOTj\n4kAExJKh88p4TUb8ByivEcYbecsA880mDxJguurscM3/IB/4FCmSQSpzS3f1aU0d\nNkfX7tuC4Hts3bbGMfab0HFwBGSTukP+LoeJxk07IR3m1AaRpLDS+Kk3pQKBgCEb\ntLLzHfcS/wUDdoWMqpsqxTbboqSk9JXfJuvoHAtw6rz2G4+tt5JZ/rcBY0fJAXCn\nbr7j2A0IUWFaoAy1yA45XfQshxMkLG3MoOhPrzx6UvuYYKti6oae4iGF2yMH0LmQ\nzVxK3OzJHI4LHOzTPNZfTEhhTPENhv55PVh7Mc4xAoGBAJIGkskzkphv3V9CwgpB\nI34WdrP84RQzR0nYolkZAqVSHcfzRuG52hikLjRxE1ZEKDD0WAq5QOLH4BAcU+Wu\nGhiOI6wfkiv9YYKlMkFKsBZBewr7/mWP7GcqPcRlV1iY8x/W/TUZNBD2HAho9xr6\n/Rg7tmteBraZc4vdfeEmCNeC\n-----END PRIVATE KEY-----\n",
    "clientEmail": "firebase-adminsdk-fbsvc@push-noti-demo-74429.iam.gserviceaccount.com",
}


initializeApp({
    credential: cert(serviceAccount),
});

export const messaging = getMessaging();