import { useState, useRef } from 'react';
import { useRouter } from 'next/router';
import { createListing } from '@/services/api';
import { FaUpload, FaTimes } from 'react-icons/fa';

export default function CreateListing() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [photos, setPhotos] = useState([]);
  const fileInputRef = useRef(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    address: '',
    city: '',
    capacity: '',
    price_per_hr: '',
    allowed_events: [],
    amenities: [],
    rules: ''
  });

  const eventTypes = ['birthday', 'wedding', 'corporate', 'workshop', 'conference', 'party'];
  const amenitiesList = ['Parking', 'WiFi', 'AC', 'Catering', 'Sound System', 'Projector', 'Stage', 'Garden', 'Swimming Pool'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const toggleArrayItem = (array, item) => {
    const currentArray = formData[array];
    if (currentArray.includes(item)) {
      setFormData({ ...formData, [array]: currentArray.filter(i => i !== item) });
    } else {
      setFormData({ ...formData, [array]: [...currentArray, item] });
    }
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    const newPhotos = files.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      name: file.name
    }));
    setPhotos([...photos, ...newPhotos]);
  };

  const removePhoto = (index) => {
    const newPhotos = photos.filter((_, i) => i !== index);
    setPhotos(newPhotos);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const listingData = {
        ...formData,
        capacity: parseInt(formData.capacity),
        price_per_hr: parseFloat(formData.price_per_hr),
        allowed_events: formData.allowed_events.join(','),
        amenities: formData.amenities.join(',')
      };

      await createListing(listingData);
      alert('Listing created successfully!');
      router.push('/dashboard');
    } catch (error) {
      console.error('Error creating listing:', error);
      alert('Failed to create listing. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">List Your Space</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="card">
            <h2 className="text-2xl font-bold mb-6">Basic Information</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Property Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="e.g., Elegant Garden Villa in Bandra"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Describe your space, its unique features, and what makes it special..."
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Address *</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Street address"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">City *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="e.g., Mumbai"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Capacity (guests) *</label>
                  <input
                    type="number"
                    name="capacity"
                    value={formData.capacity}
                    onChange={handleChange}
                    required
                    min="1"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="e.g., 100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Price per Hour (₹) *</label>
                  <input
                    type="number"
                    name="price_per_hr"
                    value={formData.price_per_hr}
                    onChange={handleChange}
                    required
                    min="0"
                    step="100"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="e.g., 5000"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Event Types */}
          <div className="card">
            <h2 className="text-2xl font-bold mb-6">Allowed Event Types *</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {eventTypes.map((event) => (
                <button
                  key={event}
                  type="button"
                  onClick={() => toggleArrayItem('allowed_events', event)}
                  className={`px-4 py-2 rounded-lg border-2 transition capitalize ${
                    formData.allowed_events.includes(event)
                      ? 'border-primary bg-primary text-white'
                      : 'border-gray-300 hover:border-primary'
                  }`}
                >
                  {event}
                </button>
              ))}
            </div>
          </div>

          {/* Amenities */}
          <div className="card">
            <h2 className="text-2xl font-bold mb-6">Amenities</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {amenitiesList.map((amenity) => (
                <button
                  key={amenity}
                  type="button"
                  onClick={() => toggleArrayItem('amenities', amenity)}
                  className={`px-4 py-2 rounded-lg border-2 transition ${
                    formData.amenities.includes(amenity)
                      ? 'border-primary bg-primary text-white'
                      : 'border-gray-300 hover:border-primary'
                  }`}
                >
                  {amenity}
                </button>
              ))}
            </div>
          </div>

          {/* Photos */}
          <div className="card">
            <h2 className="text-2xl font-bold mb-6">Photos</h2>
            
            <div 
              onClick={triggerFileInput}
              className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary-600 hover:bg-primary-50 transition cursor-pointer"
            >
              <FaUpload className="text-4xl text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-2 font-medium">Click to upload photos</p>
              <p className="text-sm text-gray-500">Add at least 5 photos (JPG, PNG up to 10MB each)</p>
              <input 
                ref={fileInputRef}
                type="file" 
                multiple 
                accept="image/*" 
                onChange={handleFileChange}
                className="hidden" 
              />
            </div>

            {/* Photo Preview Grid */}
            {photos.length > 0 && (
              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                {photos.map((photo, index) => (
                  <div key={index} className="relative group">
                    <img 
                      src={photo.preview} 
                      alt={`Upload ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg border border-gray-200"
                    />
                    <button
                      type="button"
                      onClick={() => removePhoto(index)}
                      className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                    >
                      <FaTimes className="text-sm" />
                    </button>
                    <p className="text-xs text-gray-600 mt-1 truncate">{photo.name}</p>
                  </div>
                ))}
              </div>
            )}

            {photos.length > 0 && (
              <p className="text-sm text-gray-600 mt-4">
                {photos.length} photo{photos.length !== 1 ? 's' : ''} selected
              </p>
            )}
          </div>

          {/* Rules */}
          <div className="card">
            <h2 className="text-2xl font-bold mb-6">House Rules</h2>
            <textarea
              name="rules"
              value={formData.rules}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="e.g., No smoking, No pets, Music allowed till 11 PM..."
            />
          </div>

          {/* Submit */}
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => router.push('/dashboard')}
              className="flex-1 px-8 py-3 border-2 border-gray-300 rounded-lg font-bold hover:bg-gray-100 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating...' : 'Create Listing'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
