import { injectable } from 'tsyringe';
import { IUserRepository } from '../../../domain/interface/repositories/IUserRepository';
import { User } from '../../../domain/entities/User';
import { UserModel } from '../models/UserModel';

@injectable()
export class MongoUserRepository implements IUserRepository {



    async findByEmail(email: string): Promise<User | null> {
        const userDoc = await UserModel.findOne({ email }).exec();
        return userDoc ? this.mapToEntity(userDoc) : null;
    }

    async findById(id: string): Promise<User | null> {
        const userDoc = await UserModel.findById(id).exec();
        return userDoc ? this.mapToEntity(userDoc) : null;
    }


    async saveUser(user: User): Promise<User> {
        const userDoc = new UserModel({         
            userName: user.userName,
            email: user.email,         
            profilePicUrl: user.profilePicUrl,          
            googleId: user.googleId,
        });

        const savedUser = await userDoc.save();
        return this.mapToEntity(savedUser);
    }


    async findByGoogleId(googleId: string): Promise<User | null> {
        const userData = await UserModel.findOne({ googleId });
        return userData ? this.mapToEntity(userData) : null;
    }



    private mapToEntity(userDoc: any): User {

        return new User({
            id: userDoc._id.toString(),
            userName: userDoc.userName,
            email: userDoc.email,
            profilePicUrl: userDoc.profilePicUrl,
            googleId: userDoc.googleId,
        });
    }

}
