const { Router } = require("express");
const handlerData = require("../model/handlerData");

const router = Router();

router.get("/", (req, res) => {
  res.render("index");
});

router.get("/countries", (req, res) => {
  try {
    const data = handlerData.showEntities();
    res.render("table", { data });
  } catch (err) {
    console.error(err);
    res.status(500).send(err.message);
  }
});

router.get("/choose-country", (req, res) => {
  try {
    const allCountries = handlerData.showEntities();
    res.render("chooseCountry", { country_db: allCountries });
  } catch (err) {
    console.error(err);
    res.status(500).send(err.message);
  }
});

module.exports = router;
