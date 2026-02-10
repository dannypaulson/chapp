import express, { Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import { getClient, getNearbyFriends, updateLocation } from "./db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// add some guys to the db
const client = await getClient();
await updateLocation({
  client: client,
  username: "Danny",
  longitude: "115.35",
  latitude: "51.09",
});
await updateLocation({
  client: client,
  username: "Juliana",
  longitude: "115.57",
  latitude: "51.18",
});

app.get("/api/nearbyFriends", async (req: Request, res: Response) => {
  const username = req.query.username;
  if (!username || typeof username !== "string") {
    return res
      .status(400)
      .send("Error: username is required and must be a string");
  }

  const radius = Number(req.query.radius);
  if (!radius || typeof radius !== "number") {
    return res
      .status(400)
      .send("Error: radius is required and must be a number");
  }

  const friends = await getNearbyFriends({
    client: client,
    username: username,
    radius_m: radius,
  });

  res.send(friends);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
