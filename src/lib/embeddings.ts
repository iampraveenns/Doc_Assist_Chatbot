import { embed, embedMany } from "ai";
import { google } from "@ai-sdk/google";

const EMBEDDING_MODEL = google.textEmbeddingModel("gemini-embedding-001");
const GOOGLE_EMBEDDING_OPTIONS = {
  google: {
    outputDimensionality: 1536,
  },
};

export async function generateEmbedded(text: string) {
  const input = text.replaceAll("\n", " ");

  const { embedding } = await embed({
    model: EMBEDDING_MODEL,
    value: input,
    providerOptions: GOOGLE_EMBEDDING_OPTIONS,
  });

  return embedding;
}

export async function generateEmbeddings(texts: string[]) {
  const inputs = texts.map((text) => text.replaceAll("\n", " "));

  const { embeddings } = await embedMany({
    model: EMBEDDING_MODEL,
    values: inputs,
    providerOptions: GOOGLE_EMBEDDING_OPTIONS,
  });

  return embeddings;
}