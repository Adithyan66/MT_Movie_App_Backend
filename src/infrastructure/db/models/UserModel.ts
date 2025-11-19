

import { Schema, model, Document, Types } from 'mongoose';

export interface IUser extends Document {
    _id: Types.ObjectId;
    email: string;
    userName: string;
    profilePicUrl?: string;
    googleId?: string;
}

const UserSchema = new Schema<IUser>({
    email: { type: String, required: true, unique: true },
    userName: { type: String, required: true, unique: true },
    profilePicUrl: { type: String },
    googleId: { type: String },
});

export const UserModel = model<IUser>('User', UserSchema);
