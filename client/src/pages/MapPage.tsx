import { useState, useMemo } from 'react';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import UploadZone from '@/components/UploadZone';
import TagFilter from '@/components/TagFilter';
import MapView from '@/components/MapView';
import { apiRequest } from '@/lib/queryClient';
import type { Location, ParsedCSVData } from '@shared/schema';

export default function MapPage() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [allTags, setAllTags] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [fileName, setFileName] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleDataParsed = (data: ParsedCSVData) => {
    setLocations(data.locations);
    setAllTags(data.allTags);
    setSelectedTags([]);
    setFileName('locations.csv');
    console.log(`Loaded ${data.locations.length} locations with ${data.allTags.length} unique tags`);
  };

  const handleClearData = async () => {
    try {
      await apiRequest('DELETE', '/api/locations');
      setLocations([]);
      setAllTags([]);
      setSelectedTags([]);
      setFileName(null);
      console.log('Cleared all data');
    } catch (error) {
      console.error('Failed to clear data:', error);
    }
  };

  const handleTagToggle = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const filteredLocations = useMemo(() => {
    if (selectedTags.length === 0) {
      return locations;
    }
    return locations.filter(location => 
      location.tags.some(tag => selectedTags.includes(tag))
    );
  }, [locations, selectedTags]);

  const SidebarContent = () => (
    <div className="flex flex-col gap-6 h-full">
      <div>
        <h1 className="text-2xl font-bold mb-2">Location Map</h1>
        <p className="text-sm text-muted-foreground">
          Upload a CSV file to visualize locations with tags
        </p>
      </div>

      <UploadZone
        onDataParsed={handleDataParsed}
        currentFileName={fileName || undefined}
        onClear={handleClearData}
      />

      {allTags.length > 0 && (
        <>
          <div className="flex-1 overflow-hidden">
            <TagFilter
              allTags={allTags}
              selectedTags={selectedTags}
              onTagToggle={handleTagToggle}
              onClearAll={() => setSelectedTags([])}
            />
          </div>

          <div className="text-xs text-muted-foreground space-y-1">
            <p data-testid="text-total-locations">
              Total: {locations.length} {locations.length === 1 ? 'location' : 'locations'}
            </p>
            <p data-testid="text-visible-locations">
              Visible: {filteredLocations.length} {filteredLocations.length === 1 ? 'location' : 'locations'}
            </p>
          </div>
        </>
      )}
    </div>
  );

  return (
    <div className="flex h-screen w-full">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-[360px] border-r bg-card p-6 flex-col">
        <SidebarContent />
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Mobile Header */}
        <header className="lg:hidden flex items-center justify-between p-4 border-b">
          <h1 className="text-lg font-bold">Location Map</h1>
          <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" data-testid="button-menu">
                <Menu className="w-4 h-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[320px] overflow-y-auto">
              <SidebarContent />
            </SheetContent>
          </Sheet>
        </header>

        {/* Map */}
        <div className="flex-1">
          <MapView locations={filteredLocations} />
        </div>
      </main>
    </div>
  );
}
