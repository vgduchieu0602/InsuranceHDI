import mongoose from 'mongoose'

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Kết nối tới database thành công!")
    } catch (error) {
        console.log('Lỗi khi kết nối database: ', error)
        process.exit(1)
    }
}