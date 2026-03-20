import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

/**
 * User Schema
 * Defines the structure for user documents in MongoDB
 */
const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Name is required'],
            trim: true,
            minlength: [2, 'Name must be at least 2 characters long'],
            maxlength: [100, 'Name cannot exceed 100 characters']
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            lowercase: true,
            trim: true,
            match: [
                /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
                'Please provide a valid email address'
            ]
        },
        password_hash: {
            type: String,
            required: [true, 'Password is required'],
            minlength: [6, 'Password must be at least 6 characters long']
        },
        role: {
            type: String,
            enum: {
                values: ['STUDENT', 'EMPLOYER', 'ADMIN'],
                message: '{VALUE} is not a valid role'
            },
            default: 'STUDENT',
            uppercase: true
        },
        is_active: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true, // Automatically adds createdAt and updatedAt fields
        collection: 'users' // Explicitly set collection name
    }
);

/**
 * Pre-save middleware to hash password before saving
 * Only hashes if password is modified
 */
userSchema.pre('save', async function (next) {
    // Only hash the password if it has been modified (or is new)
    if (!this.isModified('password_hash')) {
        return next();
    }

    try {
        // Generate salt and hash password
        const salt = await bcrypt.genSalt(12);
        this.password_hash = await bcrypt.hash(this.password_hash, salt);
        next();
    } catch (error) {
        next(error);
    }
});

/**
 * Instance method to compare password for login
 * @param {string} candidatePassword - The password to compare
 * @returns {Promise<boolean>} - True if password matches, false otherwise
 */
userSchema.methods.comparePassword = async function (candidatePassword) {
    try {
        return await bcrypt.compare(candidatePassword, this.password_hash);
    } catch (error) {
        throw new Error('Error comparing passwords');
    }
};

/**
 * Instance method to get user data without sensitive information
 * @returns {Object} - User object without password_hash
 */
userSchema.methods.toJSON = function () {
    const userObject = this.toObject();
    delete userObject.password_hash;
    delete userObject.__v;
    return userObject;
};

/**
 * Static method to find user by email
 * @param {string} email - User email
 * @returns {Promise<User>} - User document
 */
userSchema.statics.findByEmail = function (email) {
    return this.findOne({ email: email.toLowerCase() });
};

// Create and export the User model
const User = mongoose.model('User', userSchema);

export default User;

