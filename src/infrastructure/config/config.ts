

import dotenv from 'dotenv';


dotenv.config();

export const config = {
    mongodb: {
        uri: process.env.MONGO_URI || ''
    },
}