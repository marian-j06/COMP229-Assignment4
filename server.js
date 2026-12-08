import config from "./config/config.js";
import app from "./server/express.js";
import mongoose from "mongoose";
// A4: needed for Node v24.15+ to reach MongoDB Atlas (from the prof's deploy example)
import dns from "dns";
dns.setServers(["8.8.8.8"]);

mongoose.Promise = global.Promise;
mongoose
  .connect(config.mongoUri, {
    //useNewUrlParser: true,
    //useCreateIndex: true,
    //useUnifiedTopology: true
  })
  .then(() => {
    console.log("Connected to the database!");
  });

// A4: show the real error reason without printing the database password
mongoose.connection.on("error", function (err) {
  throw new Error("unable to connect to database: " + err.message);
});

app.get("/", (req, res) => {
  res.json({ message: "Welcome to My Portfolio application." });
});
app.listen(config.port, (err) => {
  if (err) {
    console.log(err);
  }
  console.info("Server started on port %s.", config.port);
});