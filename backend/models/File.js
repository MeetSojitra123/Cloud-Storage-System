const mongoose = require("mongoose");

const FileSchema = new mongoose.Schema(
    {
        filename: {
            type: String,
            required: true
        },

        originalName: {
            type: String,
            required: true
        },

        size: Number,

        mimeType: String,

        s3Key: {
            type: String,
            required: true
        },

        versionId: {
            type: String,
            default: null
        },

        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        isShared: {
            type: Boolean,
            default: false
        },

        shareToken: {
            type: String,
            default: null
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "File",
    FileSchema
);