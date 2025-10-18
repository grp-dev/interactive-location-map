import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import type { Location } from '@/types/location';
import 'leaflet/dist/leaflet.css';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

interface MapViewProps {
  locations: Location[];
}

function MapUpdater({ locations }: { locations: Location[] }) {
  const map = useMap();
  
  useEffect(() => {
    if (locations.length > 0) {
      const bounds = L.latLngBounds(
        locations.map(loc => [loc.latitude, loc.longitude])
      );
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [locations, map]);
  
  return null;
}

export default function MapView({ locations }: MapViewProps) {
  const defaultCenter: [number, number] = locations.length > 0
    ? [locations[0].latitude, locations[0].longitude]
    : [40.7128, -74.0060];

  return (
    <div className="h-full w-full relative" data-testid="map-container">
      <MapContainer
        center={defaultCenter}
        zoom={13}
        style={{ height: '100%', width: '100%' }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <MapUpdater locations={locations} />
        
        {locations.map((location) => (
          <Marker
            key={location.id}
            position={[location.latitude, location.longitude]}
          >
            <Popup>
              <div className="space-y-2 min-w-[200px]" data-testid={`popup-${location.id}`}>
                <h3 className="font-semibold text-sm">{location.name}</h3>
                
                {location.description && (
                  <p className="text-xs text-muted-foreground">
                    {location.description}
                  </p>
                )}
                
                <div className="flex flex-wrap gap-1">
                  {location.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="inline-block px-2 py-0.5 bg-primary/10 text-primary text-xs rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="text-xs text-muted-foreground pt-1 border-t">
                  <p>Lat: {location.latitude.toFixed(4)}</p>
                  <p>Lng: {location.longitude.toFixed(4)}</p>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      
      {locations.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center bg-muted/50 z-10 pointer-events-none">
          <p className="text-sm text-muted-foreground">
            Upload a CSV file to see locations on the map
          </p>
        </div>
      )}
    </div>
  );
}
