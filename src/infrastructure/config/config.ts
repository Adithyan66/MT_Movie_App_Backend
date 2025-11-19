import dotenv from 'dotenv';


dotenv.config();



export const config = {
    mongodb: {
        uri: process.env.MONGO_URI || ''
    },
    google: {
        tokenInfoUrl: process.env.GOOGLE_TOKEN_INFO_URL,
        userInfoUrl: process.env.GOOGLE_USER_INFO_URL
    },
    jwt: {
        accessSecret: process.env.JWT_SECRET!,
        refreshSecret: process.env.JWT_REFRESH_SECRET!,
        expiresIn: process.env.JWT_EXPIRES_IN || '15m',
        refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d'
    }
}