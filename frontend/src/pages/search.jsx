import { useState } from 'react';
import SearchBar from '@/components/user/SearchBar';
import SpaceCard from '@/components/user/SpaceCard';
import AISuggestions from '@/components/ai/AISuggestions';
import { searchSpaces, getAISuggestions } from '@/services/api';
import { mockSpaces, mockSuggestions } from '@/utils/mockData';

export default function Search() {
  const [spaces, setSpaces] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (filters) => {
    setLoading(true);
    try {
      const results = await searchSpaces(filters);
      setSpaces(results.listings || results);
      
      const aiSuggestions = await getAISuggestions(filters);
      setSuggestions(aiSuggestions || mockSuggestions);
    } catch (error) {
      console.error('Search error:', error);
      // Use mock data as fallback
      setSpaces(mockSpaces);
      setSuggestions(mockSuggestions);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6 text-gray-900">Find Your Perfect Space</h1>
        
        <SearchBar onSearch={handleSearch} />
        
        <div className="mt-6">
          <AISuggestions suggestions={suggestions} />
        </div>
        
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Finding spaces...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {spaces.map((space) => (
              <SpaceCard key={space.id} space={space} />
            ))}
          </div>
        )}
        
        {!loading && spaces.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg border border-gray-200 mt-8">
            <p className="text-gray-600">No spaces found. Try adjusting your search filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
