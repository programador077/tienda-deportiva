import React, { useState } from 'react';
import { MapPin, Navigation, Loader2 } from 'lucide-react';
import { findNearbyPlaces } from '../services/geminiService';
import { LocationState, GroundingChunk } from '../types';

const StoreLocator: React.FC = () => {
  const [query, setQuery] = useState('');
  const [resultText, setResultText] = useState('');
  const [groundingChunks, setGroundingChunks] = useState<GroundingChunk[]>([]);
  const [loading, setLoading] = useState(false);
  const [location, setLocation] = useState<LocationState | undefined>(undefined);
  const [locationStatus, setLocationStatus] = useState<'idle' | 'locating' | 'located' | 'error'>('idle');

  const handleGetLocation = () => {
    setLocationStatus('locating');
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          });
          setLocationStatus('located');
        },
        () => {
          setLocationStatus('error');
        }
      );
    } else {
      setLocationStatus('error');
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;

    setLoading(true);
    setResultText('');
    setGroundingChunks([]);

    try {
      const response = await findNearbyPlaces(query, location);
      const text = response.text || "No results found.";
      setResultText(text);
      
      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks as GroundingChunk[];
      if (chunks) {
        setGroundingChunks(chunks);
      }
    } catch (error) {
      setResultText("System malfunction. Unable to access satellite data.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-racing-slate text-white p-8 rounded-xl border border-gray-800 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-racing-neon/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      
      <div className="flex items-center gap-3 mb-6">
        <MapPin className="text-racing-neon w-8 h-8" />
        <h2 className="text-2xl font-display font-bold">TRACK & STORE LOCATOR</h2>
      </div>

      <p className="text-gray-400 mb-6">
        Locate official Apex dealers or find race tracks near you using our satellite link (Powered by Gemini + Google Maps).
      </p>

      <div className="flex flex-col gap-4 mb-8">
        <div className="flex gap-2">
          <button 
            onClick={handleGetLocation}
            className={`p-3 rounded bg-gray-800 border border-gray-700 hover:bg-gray-700 transition-colors ${locationStatus === 'located' ? 'text-green-500' : 'text-gray-400'}`}
            title="Use current location"
          >
            {locationStatus === 'locating' ? <Loader2 className="animate-spin w-5 h-5" /> : <Navigation className="w-5 h-5" />}
          </button>
          <form onSubmit={handleSearch} className="flex-1 flex gap-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g., 'Race tracks near me' or 'Karting centers in Austin'"
              className="flex-1 bg-black border border-gray-700 rounded px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-racing-neon"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-racing-neon text-black font-bold px-6 py-3 rounded hover:bg-cyan-400 transition-colors disabled:opacity-50"
            >
              {loading ? 'SCANNING...' : 'SCAN'}
            </button>
          </form>
        </div>
        {locationStatus === 'located' && <span className="text-xs text-green-500">Location lock acquired.</span>}
      </div>

      {/* Results Display */}
      {(resultText || groundingChunks.length > 0) && (
        <div className="bg-black/50 p-6 rounded border border-gray-800 animate-fadeIn">
          <div className="prose prose-invert max-w-none mb-4 text-sm text-gray-300">
             {resultText.split('\n').map((line, i) => <p key={i}>{line}</p>)}
          </div>

          {groundingChunks.length > 0 && (
            <div className="grid gap-3 mt-4">
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Detected Locations</h3>
              {groundingChunks.map((chunk, index) => {
                if (chunk.maps?.uri) {
                   return (
                    <a 
                      key={index} 
                      href={chunk.maps.uri} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 bg-gray-800/50 hover:bg-gray-800 border border-gray-700 rounded transition-all group"
                    >
                      <div>
                        <span className="font-bold text-racing-neon block">{chunk.maps.title}</span>
                      </div>
                      <MapPin className="w-4 h-4 text-gray-500 group-hover:text-racing-neon" />
                    </a>
                   )
                }
                return null;
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default StoreLocator;