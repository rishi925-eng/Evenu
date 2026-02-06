import { FaRobot, FaLightbulb } from 'react-icons/fa';

export default function AISuggestions({ suggestions }) {
  if (!suggestions || suggestions.length === 0) return null;

  return (
    <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6 mb-6">
      <div className="flex items-center mb-4">
        <FaRobot className="text-primary text-2xl mr-2" />
        <h3 className="text-xl font-bold">AI Recommendations</h3>
      </div>
      
      <div className="space-y-3">
        {suggestions.map((suggestion, index) => (
          <div key={index} className="flex items-start bg-white rounded-lg p-4">
            <FaLightbulb className="text-yellow-500 mt-1 mr-3" />
            <div>
              <h4 className="font-semibold mb-1">{suggestion.title}</h4>
              <p className="text-sm text-gray-600">{suggestion.description}</p>
              {suggestion.match_score && (
                <span className="inline-block mt-2 text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                  {suggestion.match_score}% Match
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
