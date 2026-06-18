const express = require("express");

const router = express.Router();

const auth =
    require("../middleware/auth");

const upload =
    require("../middleware/upload");

const {
    uploadFile,
    getFiles,
    downloadFile,
    deleteFile,
    shareFile,
    accessSharedFile
} = require(
    "../controllers/fileController"
);

router.post(
    "/upload",
    auth,
    upload.single("file"),
    uploadFile
);

router.get(
    "/",
    auth,
    getFiles
);

router.get(
    "/download/:id",
    auth,
    downloadFile
);

router.delete(
    "/:id",
    auth,
    deleteFile
);

router.post(
    "/share/:id",
    auth,
    shareFile
);

router.get(
    "/shared/:token",
    accessSharedFile
);

module.exports = router;