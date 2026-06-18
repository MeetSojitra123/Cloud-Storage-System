const {
    PutObjectCommand,
    GetObjectCommand,
    DeleteObjectCommand
} = require("@aws-sdk/client-s3");

const {
    getSignedUrl
} = require("@aws-sdk/s3-request-presigner");

const { v4: uuidv4 } = require("uuid");

const s3 = require("../config/s3");
const File = require("../models/File");

const uploadFile = async (req, res) => {
    try {

        if (!req.file) {
            return res.status(400).json({
                message: "No file uploaded"
            });
        }

        const key =
            Date.now() +
            "-" +
            req.file.originalname;

        const result =
            await s3.send(
                new PutObjectCommand({
                    Bucket:
                        process.env.AWS_BUCKET_NAME,

                    Key: key,

                    Body:
                        req.file.buffer,

                    ContentType:
                        req.file.mimetype
                })
            );

        const file =
            await File.create({
                filename: key,
                originalName:
                    req.file.originalname,
                size:
                    req.file.size,
                mimeType:
                    req.file.mimetype,
                s3Key: key,
                versionId:
                    result.VersionId || null,
                owner:
                    req.user.userId
            });

        res.status(201).json({
            success: true,
            file
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });
    }
};

const getFiles = async (req, res) => {
    try {

        const files =
            await File.find({
                owner:
                    req.user.userId
            }).sort({
                createdAt: -1
            });

        res.json(files);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });
    }
};

const downloadFile =
    async (req, res) => {

        try {

            const file =
                await File.findById(
                    req.params.id
                );

            if (!file) {
                return res.status(404).json({
                    message:
                        "File not found"
                });
            }

            const command =
                new GetObjectCommand({
                    Bucket:
                        process.env.AWS_BUCKET_NAME,
                    Key:
                        file.s3Key
                });

            const signedUrl =
                await getSignedUrl(
                    s3,
                    command,
                    {
                        expiresIn: 3600
                    }
                );

            res.json({
                success: true,
                downloadUrl:
                    signedUrl
            });

        } catch (err) {

            res.status(500).json({
                message:
                    err.message
            });
        }
    };

const deleteFile =
    async (req, res) => {

        try {

            const file =
                await File.findById(
                    req.params.id
                );

            if (!file) {
                return res.status(404).json({
                    message:
                        "File not found"
                });
            }

            await s3.send(
                new DeleteObjectCommand({
                    Bucket:
                        process.env.AWS_BUCKET_NAME,
                    Key:
                        file.s3Key
                })
            );

            await File.findByIdAndDelete(
                req.params.id
            );

            res.json({
                success: true,
                message:
                    "File deleted successfully"
            });

        } catch (err) {

            res.status(500).json({
                message:
                    err.message
            });
        }
    };

const shareFile =
    async (req, res) => {

        try {

            const file =
                await File.findById(
                    req.params.id
                );

            if (!file) {
                return res.status(404).json({
                    message:
                        "File not found"
                });
            }

            file.isShared = true;

            file.shareToken =
                uuidv4();

            await file.save();

            res.json({
                success: true,
                shareLink:
                    `http://localhost:5000/api/files/shared/${file.shareToken}`
            });

        } catch (err) {

            res.status(500).json({
                message:
                    err.message
            });
        }
    };

const accessSharedFile =
    async (req, res) => {

        try {

            const file =
                await File.findOne({
                    shareToken:
                        req.params.token
                });

            if (!file) {
                return res.status(404).json({
                    message:
                        "Shared file not found"
                });
            }

            const command =
                new GetObjectCommand({
                    Bucket:
                        process.env.AWS_BUCKET_NAME,
                    Key:
                        file.s3Key
                });

            const signedUrl =
                await getSignedUrl(
                    s3,
                    command,
                    {
                        expiresIn: 3600
                    }
                );

            res.json({
                success: true,
                downloadUrl:
                    signedUrl
            });

        } catch (err) {

            res.status(500).json({
                message:
                    err.message
            });
        }
    };

module.exports = {
    uploadFile,
    getFiles,
    downloadFile,
    deleteFile,
    shareFile,
    accessSharedFile
};