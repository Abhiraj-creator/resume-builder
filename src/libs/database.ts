import mongoose from 'mongoose';

export const ConnectToDb = async () => {
    try {
        return await mongoose.connect(process.env.MONGO_URI!)
        console.log('mongodb connected')
    } catch (error) {
        console.log(error)
    }
}