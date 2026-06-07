import mongoose from "mongoose";
import { USER } from "@/types/user.types";
import bcrypt from 'bcrypt'

const UserSchema = new mongoose.Schema<USER>({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true,
    },
    mobile: {
        type: String,
    }
}, {
    timestamps: true
})

UserSchema.pre('save', function (): void {
    if (this.isModified(this.password)) return
    this.password = bcrypt.hashSync(this.password, 10)
})

UserSchema.methods.comparePassword = function (candidatePassword: string) {
    return bcrypt.compareSync(candidatePassword, this.password)
}

const UserModel =  mongoose.models.user || mongoose.model('user', UserSchema);

export default UserModel