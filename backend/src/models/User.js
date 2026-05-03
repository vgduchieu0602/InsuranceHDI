import mongoose from 'mongoose'

const DB_NAME = 'User'
const COLLECTION_NAME = 'Users'

const userSchema = new mongoose.Schema({
    userName: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    displayName: {
        type: String,
        required: true,
        trim: true
    },
    avatarUrl: {
        type: String,
    },
    avatarId: {
        type: String,
    },
    bio: {
        type: String,
        maxlength: 500,
    },
    phone: {
        type: String,
        sparse: true, //cho phép null, nhưng không được trùng
    }
}, {
    timestamps: true,
    collection: COLLECTION_NAME
})

const User = mongoose.model(DB_NAME, userSchema)

export default User