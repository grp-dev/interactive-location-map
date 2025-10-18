export interface Location {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  tags: string[];
  description?: string;
  [key: string]: any;
}

export interface ParsedCSVData {
  locations: Location[];
  allTags: string[];
}
