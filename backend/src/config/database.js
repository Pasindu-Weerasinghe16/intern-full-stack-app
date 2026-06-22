import crypto from 'crypto';
if (!globalThis.crypto) {
    globalThis.crypto = crypto;
}



import mongoose from 'mongoose';
import fs from 'fs';

function getSecret(secretPath) {
    try {
        if (!secretPath) return null;
        return fs.readFileSync(secretPath, 'utf8').trim();
    } catch (error) {
        console.warn(`Could not read secret at ${secretPath}. This is normal if running locally.`);
        return null;
    }
}

const connectDB = async () => {
    try {
        const dbUser = getSecret(process.env.DB_USERNAME_FILE);
        const dbPassword = getSecret(process.env.DB_PASSWORD_FILE);
        const dbName = process.env.DB_NAME || 'posts-app';


        const dbHost = process.env.DB_HOST || 'mongodb';

        let mongoURI;

        if (dbUser && dbPassword) {
            mongoURI = `mongodb://${dbUser}:${dbPassword}@${dbHost}:27017/${dbName}?authSource=admin`;
        } else {

            mongoURI = `mongodb://${dbHost}:27017/${dbName}`;
        }

        console.log(`[Database Setup] Connecting to: mongodb://${dbHost}:27017/${dbName}`);

        await mongoose.connect(mongoURI);
        console.log(`Database connected successfully to ${dbHost} / ${dbName}`);
    } catch (error) {
        console.error('Database connection failed:', error);
        process.exit(1);
    }
}

export default connectDB;