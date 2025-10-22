import express from "express";
import bodyParser from "body-parser";
import pg from "pg";

const app = express();
const port = 3000;

const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "permalist",
  password: "7887",
  port: 5432,
});
db.connect();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM items ORDER BY id ASC");
    const items = result.rows;
    console.log(items)
    res.render("index.ejs", {
      listTitleToday: "Today",
      listTitleWeek: "Week",
      listTitleMonth: "Month",
      listItems: items,
    });
  } catch (err) {
    console.log(err);
  }
});

app.post("/addtoday", async (req, res) => {
  const item = req.body.newItem;
  // items.push({title: item});
  try {
    await db.query("INSERT INTO items (titletoday,titleweek,titlemonth) VALUES ($1,'','')", [item]);
    res.redirect("/");
  } catch (err) {
    console.log(err);
  }
});

app.post("/addweek", async (req, res) => {
  const item = req.body.newItem;
  // items.push({title: item});
  try {
    await db.query("INSERT INTO items (titletoday,titleweek,titlemonth) VALUES ('',$1,'')", [item]);
    res.redirect("/");
  } catch (err) {
    console.log(err);
  }
});

app.post("/addmonth", async (req, res) => {
  const item = req.body.newItem;
  // items.push({title: item});
  console.log(item)
  try {
    await db.query("INSERT INTO items (titletoday,titleweek,titlemonth) VALUES ('','',$1)", [item]);
    res.redirect("/");
  } catch (err) {
    console.log(err);
  }
});


app.post("/edittoday", async (req, res) => {
  const item = req.body.updatedItemTitle;
  const id = req.body.updatedItemId;

  try {
    await db.query("UPDATE items SET titletoday = ($1) WHERE id = $2", [item, id]);
    res.redirect("/");
  } catch (err) {
    console.log(err);
  }
});

app.post("/editweek", async (req, res) => {
  const item = req.body.updatedItemTitle;
  const id = req.body.updatedItemId;

  try {
    await db.query("UPDATE items SET titleweek = ($1) WHERE id = $2", [item, id]);
    res.redirect("/");
  } catch (err) {
    console.log(err);
  }
});

app.post("/editmonth", async (req, res) => {
  const item = req.body.updatedItemTitle;
  const id = req.body.updatedItemId;

  try {
    await db.query("UPDATE items SET titlemonth = ($1) WHERE id = $2", [item, id]);
    res.redirect("/");
  } catch (err) {
    console.log(err);
  }
});

app.post("/delete", async (req, res) => {
  const id = req.body.deleteItemId;
  try {
    await db.query("DELETE FROM items WHERE id = $1", [id]);
    res.redirect("/");
  } catch (err) {
    console.log(err);
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
