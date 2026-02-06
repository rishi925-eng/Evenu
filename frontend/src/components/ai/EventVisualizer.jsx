import { useState } from 'react';
import { FaMagic } from 'react-icons/fa';
import Image from 'next/image';

export default function EventVisualizer() {
  const [eventType, setEventType] = useState('');
  const [theme, setTheme] = useState('');
  const [loading, setLoading] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);

  const generatePreview = async () => {
    setLoading(true);
    // API call to AI service
    setTimeout(() => {
      setPreviewImage('/images/preview-sample.jpg');
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="card">
      <div className="flex items-center mb-4">
        <FaMagic className="text-purple-500 text-xl mr-2" />
        <h3 className="text-lg font-bold">AI Event Visualizer</h3>
      </div>
      
      <p className="text-sm text-gray-600 mb-4">
        See how this space would look for your event!
      </p>
      
      <div className="space-y-4">
        <select
          value={eventType}
          onChange={(e) => setEventType(e.target.value)}
          className="w-full px-4 py-2 border rounded-lg"
        >
          <option value="">Select Event Type</option>
          <option value="birthday">Birthday Party</option>
          <option value="wedding">Wedding Reception</option>
          <option value="corporate">Corporate Meetup</option>
        </select>
        
        <input
          type="text"
          placeholder="Theme (e.g., Bohemian, Modern, Traditional)"
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
          className="w-full px-4 py-2 border rounded-lg"
        />
        
        <button
          onClick={generatePreview}
          disabled={!eventType || loading}
          className="btn-primary w-full"
        >
          {loading ? 'Generating...' : 'Generate AI Preview'}
        </button>
        
        {previewImage && (
          <div className="relative h-64 rounded-lg overflow-hidden">
            <Image src={previewImage} alt="AI Preview" fill className="object-cover" />
          </div>
        )}
      </div>
    </div>
  );
}
