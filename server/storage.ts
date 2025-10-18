import { type Location, type InsertLocation } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Location operations
  getLocations(): Promise<Location[]>;
  addLocations(locations: InsertLocation[]): Promise<Location[]>;
  clearLocations(): Promise<void>;
}

export class MemStorage implements IStorage {
  private locations: Map<string, Location>;

  constructor() {
    this.locations = new Map();
  }

  async getLocations(): Promise<Location[]> {
    return Array.from(this.locations.values());
  }

  async addLocations(insertLocations: InsertLocation[]): Promise<Location[]> {
    const locations: Location[] = insertLocations.map((loc) => ({
      ...loc,
      id: randomUUID(),
    }));
    
    locations.forEach((location) => {
      this.locations.set(location.id, location);
    });
    
    return locations;
  }

  async clearLocations(): Promise<void> {
    this.locations.clear();
  }
}

export const storage = new MemStorage();
