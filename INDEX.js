import express from "express";
import { addonBuilder } from "stremio-addon-sdk";

const manifest = {
  id: "net.asiaflix",
  version: "1.0.0",
  name: "asiaflix",
  description: "Streams from asiaflix.net",
  types: ["movie", "series"],
  resources: ["catalog", "stream"],
  catalogs: [{
    type: "series",
    id: "asia-series",
    name: "asiaflix",
    extra: [{ name: "search", isRequired: false }]
  }]
};

const builder = new addonBuilder(manifest);

// Catalog: when user searches, return example items
builder.defineCatalogHandler(({ type, extra }) => {
  const search = extra?.search?.toLowerCase() || "";
  const metas = [];

  // Example static matches
  if (search.includes("fresh off")) {
    metas.push({
      id: "fresh-off-the-Sea-2|674f4973d7a0bd34a22dc897",
      type: "series",
      name: "Fresh Off the Sea 2",
      poster: "https://asiaflix.net/images/default-poster.png",
      description: "Watch Fresh Off the Sea Season 2 on asiaflix."
    });
  }

  // Later, you can expand this with real search logic
  return Promise.resolve({ metas });
});

// Stream: provide link to your site
builder.defineStreamHandler(({ id }) => {
  const [slug, videoId] = id.split("|");
  const episode = "2"; // for now, a test example

  const streamUrl = `https://asiaflix.net/play/${slug}/${videoId}/${episode}`;
  const streams = [
    {
      title: "Watch on asiaflix",
      externalUrl: streamUrl
    }
  ];

  return Promise.resolve({ streams });
});

const addonInterface = builder.getInterface();
const app = express();
app.use((req, res) => addonInterface(req, res));

const port = process.env.PORT || 7000;
app.listen(port, () => console.log(`✅ asiaflix Addon running on port ${port}`));
