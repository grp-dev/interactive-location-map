import { useState } from 'react';
import TagFilter from '../TagFilter';

export default function TagFilterExample() {
  const [selectedTags, setSelectedTags] = useState<string[]>(['Restaurant']);
  
  const allTags = ['Restaurant', 'Park', 'Museum', 'Shopping', 'Hotel', 'Beach', 'Attraction'];
  
  const handleTagToggle = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };
  
  return (
    <TagFilter
      allTags={allTags}
      selectedTags={selectedTags}
      onTagToggle={handleTagToggle}
      onClearAll={() => setSelectedTags([])}
    />
  );
}
