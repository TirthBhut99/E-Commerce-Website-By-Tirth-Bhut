const { url } = require("inspector");
const mongoose = require("mongoose");
const { type } = require("os");

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Please enter product Name:"],
        trim: true
    },
    description: {
        type: String,
        required: [true, "Please enter product Description:"],
    },
    price: {
        type: Number,
        required: [true, "Please enter product Price:"],
        maxLength: [8, "Price cannot exceed 8 characters"],
    },
    ratings: {
        type: Number,
        default: 0
    },
    Image: [
        {
            public_id: {
                type: String,
                required: true
            },
            url: {
                type: String,
                required: true
            }
        }
    ],
    category: {
        type: String,
        required: [true, "Please enter product Category"],
    },
    stock: {
        type: Number,
        required: [true, "Please enter product Stock"],
        maxLength: [4, "stock cannot exceed 4 charachters"],
    },
    numofReviews: {
        type: Number,
        default: 0
    },
    reviews: [
        {
            user: {
                type: mongoose.Schema.ObjectId,
                ref: "User",
                required: true,
              },

            name: {
                type: String,
                required: true,
            },
            rating: {
                type: Number,
                required: true,
            },
            Comment: {
                type: String,
                required: true
            }
        }
    ],
    
    user: {
        type: mongoose.Schema.ObjectId,
        ref: "User",
        required: true,
      },

    createAt: {
        type: Date,
        default: Date.now
    }
})

module.exports = mongoose.model("product", productSchema);
