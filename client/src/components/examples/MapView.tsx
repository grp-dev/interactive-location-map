import MapView from '../MapView';
import type { Location } from '@/types/location';

export default function MapViewExample() {
  const sampleLocations: Location[] = [
    {
      id: '1',
      name: 'Central Park',
      latitude: 40.785091,
      longitude: -73.968285,
      tags: ['Park', 'Attraction'],
      description: 'A large public park in Manhattan'
    },
    {
      id: '2',
      name: 'Times Square',
      latitude: 40.758896,
      longitude: -73.985130,
      tags: ['Attraction', 'Shopping'],
      description: 'Major commercial intersection and tourist destination'
    },
    {
      id: '3',
      name: 'Empire State Building',
      latitude: 40.748817,
      longitude: -73.985428,
      tags: ['Attraction', 'Landmark'],
      description: 'Iconic 102-story Art Deco skyscraper'
    }
  ];

  return (
    <div style={{ height: '600px', width: '100%' }}>
      <MapView locations={sampleLocations} />
    </div>
  );
}
