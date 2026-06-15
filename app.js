const express = require("express");
const session = require("express-session");
const path = require("path");
const countryRoutes = require("./src/routes/countryRoutes");
const battleRoutes = require("./src/routes/battleRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "src", "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "src", "public")));
app.use(
  session({
    secret: "country-secret",
    resave: false,
    saveUninitialized: true,
  })
);

app.use("/", countryRoutes);
app.use("/", battleRoutes);

app.listen(PORT, () => {
  console.log(`Country Battle running on http://localhost:${PORT}`);
});
