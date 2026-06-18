require("dotenv").config();

const express =
    require("express");

const cors =
    require("cors");

const passport =
    require("passport");

const session =
    require("express-session");

const connectDB =
    require("./config/db");

connectDB();

const app = express();

app.enable("trust proxy");

require("./config/passport")(
    passport
);

app.use(cors());

app.use(express.json());

app.use(
    session({
        secret: "cloudstorage",
        resave: false,
        saveUninitialized: false
    })
);

app.use(
    passport.initialize()
);

app.use(
    passport.session()
);

app.use(
    "/auth",
    require("./routes/authRoutes")
);

app.use(
    "/api/files",
    require("./routes/fileRoutes")
);

app.get(
    "/",
    (req, res) => {
        res.send(
            "Cloud Storage API Running"
        );
    }
);

const PORT =
    process.env.PORT || 5000;

app.listen(
    PORT,
    () => {
        console.log(
            `Server running on port ${PORT}`
        );
    }
);