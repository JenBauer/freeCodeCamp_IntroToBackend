import { User } from "../models/user.model.js";

const registerUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Validation
        if (!username || !email || !password) {
            return res.status(400).json({message : "All fields are required."})
        }

        // Check for existing user
        const existingUser = await User.findOne({email: email.toLowerCase()})
        if (existingUser) {
            return res.status(400).json({message : "User already exists."})
        }

        // Create user
        const user = await User.create ({
            username,
            email: email.toLowerCase(),
            password,
            loggedIn: false,
        });

        res.status(201).json({
            message : "User registered successfully.",
            user: {id: user._id, email: user.email, username: user.username }
        })
    } catch (error) {
        res.status(500).json({message : "Internal Server Error", error: error.message});
    }
};

const loginUser = async (req, res) => {
    try {
        // Check that they exist
        const { email, password } = req.body;
        const user = await User.findOne({
            email: email.toLowerCase()
        })
        
        if(!user) return res.status(400).json({
            message: "User not found."
        });

        // Compare password
        const isMatch = await user.comparePassword(password);
        if(!isMatch) return res.status(400).json({
            message: "Invalid credentials."
        });

        res.status(200).json({
            message: "User logged in.",
            user: {
                id: user._id,
                email: user.email,
                username: user.username
            }
        });
    } catch (error) {
        res.status(500).json({
            message: "Internal server error."
        });
    }
}

const logoutUser = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({
            email
        });
        if (!user) return res.status(404).json({
            message: "User not found."
        }) 
        res.status(200).json({
            message: "User logged out.",
        });
    } catch (error) {
        res.status(500).json({
            message: "Internal server error.", error
        });
    }
}

export {
    registerUser,
    loginUser,
    logoutUser
}