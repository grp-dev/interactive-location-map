import { z } from "zod";

// Location schema for CSV data
export const locationSchema = z.object({
  id: z.string(),
  name: z.string(),
  latitude: z.number(),
  longitude: z.number(),
  tags: z.array(z.string()),
  description: z.string().optional(),
});

export const insertLocationSchema = locationSchema.omit({ id: true });

export type Location = z.infer<typeof locationSchema>;
export type InsertLocation = z.infer<typeof insertLocationSchema>;

// Parsed CSV response
export const parsedCSVSchema = z.object({
  locations: z.array(locationSchema),
  allTags: z.array(z.string()),
});

export type ParsedCSVData = z.infer<typeof parsedCSVSchema>;
