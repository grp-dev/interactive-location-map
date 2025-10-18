import { useCallback, useState } from 'react';
import { Upload, FileText, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Papa from 'papaparse';
import { apiRequest } from '@/lib/queryClient';
import type { Location, ParsedCSVData, InsertLocation } from '@shared/schema';

interface UploadZoneProps {
  onDataParsed: (data: ParsedCSVData) => void;
  currentFileName?: string;
  onClear?: () => void;
}

export default function UploadZone({ onDataParsed, currentFileName, onClear }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processCSV = useCallback(async (file: File) => {
    setIsProcessing(true);
    setError(null);
    
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        try {
          const insertLocations: InsertLocation[] = [];
          
          results.data.forEach((row: any, index: number) => {
            const lat = parseFloat(row.latitude || row.lat);
            const lng = parseFloat(row.longitude || row.lng || row.lon);
            
            if (isNaN(lat) || isNaN(lng)) {
              console.warn(`Skipping row ${index + 1}: Invalid coordinates`);
              return;
            }
            
            const tags = row.tags ? 
              row.tags.split(',').map((t: string) => t.trim()).filter(Boolean) : 
              ['Uncategorized'];
            
            insertLocations.push({
              name: row.name || row.title || `Location ${index + 1}`,
              latitude: lat,
              longitude: lng,
              tags,
              description: row.description || row.desc || '',
            });
          });
          
          if (insertLocations.length === 0) {
            setError('No valid locations found in CSV. Please ensure latitude and longitude columns exist.');
            setIsProcessing(false);
            return;
          }
          
          // Send to backend
          const response = await apiRequest('POST', '/api/locations', insertLocations);
          const data = await response.json();
          
          onDataParsed(data);
          setIsProcessing(false);
        } catch (err) {
          console.error('Error processing CSV:', err);
          setError('Error processing CSV file. Please check the format.');
          setIsProcessing(false);
        }
      },
      error: () => {
        setError('Failed to parse CSV file.');
        setIsProcessing(false);
      }
    });
  }, [onDataParsed]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file && file.type === 'text/csv') {
      processCSV(file);
    } else {
      setError('Please upload a CSV file.');
    }
  }, [processCSV]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processCSV(file);
    }
  }, [processCSV]);

  if (currentFileName) {
    return (
      <Card className="p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <FileText className="w-4 h-4 text-primary shrink-0" />
            <span className="text-sm truncate" data-testid="text-filename">{currentFileName}</span>
          </div>
          <Button
            size="icon"
            variant="ghost"
            onClick={onClear}
            data-testid="button-clear-file"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card
      className={`p-6 border-2 border-dashed transition-colors ${
        isDragging ? 'border-primary bg-primary/5' : 'border-border'
      }`}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      data-testid="upload-zone"
    >
      <div className="flex flex-col items-center gap-4 text-center">
        <div className={`p-3 rounded-full ${isDragging ? 'bg-primary/10' : 'bg-muted'}`}>
          <Upload className={`w-8 h-8 ${isDragging ? 'text-primary' : 'text-muted-foreground'}`} />
        </div>
        
        <div className="space-y-1">
          <p className="text-sm font-medium">
            {isProcessing ? 'Processing...' : 'Drop your CSV file here'}
          </p>
          <p className="text-xs text-muted-foreground">
            or click to browse
          </p>
        </div>

        <input
          type="file"
          accept=".csv"
          onChange={handleFileSelect}
          className="hidden"
          id="csv-upload"
          disabled={isProcessing}
        />
        
        <Button
          variant="outline"
          size="sm"
          onClick={() => document.getElementById('csv-upload')?.click()}
          disabled={isProcessing}
          data-testid="button-browse"
        >
          Browse Files
        </Button>

        <div className="text-xs text-muted-foreground space-y-1">
          <p className="font-medium">Required columns:</p>
          <p className="font-mono">latitude, longitude, name, tags</p>
        </div>

        {error && (
          <p className="text-xs text-destructive" data-testid="text-error">
            {error}
          </p>
        )}
      </div>
    </Card>
  );
}
