import { createClient } from "contentful";

if (!process.env.CONTENTFUL_SPACE_ID) {
  throw new Error("CONTENTFUL_SPACE_ID is missing");
}

if (!process.env.CONTENTFUL_DELIVERY_TOKEN) {
  throw new Error("CONTENTFUL_DELIVERY_TOKEN is missing");
}

export const contentfulClient = createClient({
  space: process.env.CONTENTFUL_SPACE_ID,
  accessToken: process.env.CONTENTFUL_DELIVERY_TOKEN,
});
