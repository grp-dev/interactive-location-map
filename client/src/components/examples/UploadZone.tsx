import UploadZone from '../UploadZone';

export default function UploadZoneExample() {
  return (
    <UploadZone 
      onDataParsed={(data) => {
        console.log('CSV data parsed:', data);
      }}
    />
  );
}
