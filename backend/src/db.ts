import dotenv from "dotenv";
import { createClient } from "redis";

type RedisClientType = ReturnType<typeof createClient>;

dotenv.config({ path: "./../.env" });

export async function getClient(): Promise<RedisClientType> {
  const client = createClient({
    ...(process.env.REDIS_PASSWORD
      ? { password: process.env.REDIS_PASSWORD }
      : {}),
  });

  client.on("error", (err) => console.log("Redis client error: ", err));

  await client.connect();
  return client;
}

export async function updateLocation({
  client,
  username,
  longitude,
  latitude,
}: {
  client: RedisClientType;
  username: string;
  longitude: string;
  latitude: string;
}): Promise<void> {
  await client.geoAdd(
    "locations",
    { longitude: longitude, latitude: latitude, member: username },
    { XX: true },
  );
}

export async function getNearbyFriends({
  client,
  username,
  radius_m,
}: {
  client: RedisClientType;
  username: string;
  radius_m: number;
}): Promise<string[]> {
  return await client.geoSearch("locations", username, {
    radius: radius_m,
    unit: "m",
  });
}

// test case below

// const client = await getClient()

// await updateLocation({client: client, username: "Danny", longitude: "115.35", latitude: "51.09"});
// await updateLocation({client: client, username: "Juliana", longitude: "115.57", latitude: "51.18"});

// const friendsNearBy = await getNearbyFriends({client: client, username: "Danny", radius_m: 50000});
// console.log("Friends near by Danny:", friendsNearBy)
