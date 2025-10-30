import express from "express";
import axios from "axios";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("index.ejs");
});

app.get("/random", async (req, res) => {
  try {
    const response = await axios.get("https://dog.ceo/api/breeds/image/random");
    const result = response.data;
    res.render("random.ejs", { imageUrl: result.message });
  } catch (error) {}
});

app.get("/breeds", async (req, res) => {
  try {
    const response = await axios.get("https://dog.ceo/api/breeds/list/all");
    const result = response.data;
    res.render("breeds.ejs", { breeds: Object.keys(result.message) });
  } catch (error) {}
});

app.post("/breed", async (req, res) => {
  try {
    const selectedBreed = req.body.breed;
    const response = await axios.get(
      `https://dog.ceo/api/breed/${selectedBreed}/images/random`
    );
    const result = response.data;
    console.log(result);
    res.render("breed.ejs", { imageUrl: result.message, breed: selectedBreed });
  } catch (error) {}
});

app.listen(port, () => {
  console.log(`Listening to ${port}`);
});
