import express from "express";
import playlist from "./db/playlist.js";

const app = express();

export default app;

app.get("/", (req, res)=>{
  res.send("You've reached the Playlist API!");
});

app.get("/playlist", (req, res)=>{
  res.send(playlist);
});

app.get("/playlist/:index", (req, res)=>{
  const {index} = req.params;
  res.send(playlist[index]);
});

