import { useState, useRef, type ChangeEvent, type KeyboardEvent } from 'react';
import { Search, Map as MapIcon, Mail, Target, Info, HelpCircle, MapPin, ExternalLink, TrendingUp, X, AlertCircle, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Location } from './types';
import { searchLocations } from './api';
import Map from './components/Map';

export default function App() {
  const [activeTab, setActiveTab] = useState<'pincode' | 'area' | 'region'>('pincode');
  const [searchInput, setSearchInput] = useState('');
  const [results, setResults] = useState<Location[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [popularLoading, setPopularLoading] = useState<string | null>(null);
  const [selectedLocationId, setSelectedLocationId] = useState<string | null>(null);
  const [hoveredLocationId, setHoveredLocationId] = useState<string | null>(null);

  const resultsRef = useRef<HTMLDivElement>(null);
  const debounceTimerRef = useRef<NodeJS.Timeout | undefined>(undefined);

  const triggerSearch = async (input: string, tab: 'pincode' | 'area' | 'region') => {
    if (!input.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const query = tab === 'pincode'
        ? { pincode: input }
        : { area: input }; // Use area parameter for both area and region search
      const data = await searchLocations(query);
      setResults(data);
      setHasSearched(true);
      setSelectedLocationId(data.length === 1 ? data[0].id : null);
      setHoveredLocationId(null);
      // Ensure we jump to the first new result
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to fetch locations');
    } finally {
      setLoading(false);
      setPopularLoading(null);
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value;

    // Validation
    if (activeTab === 'pincode') {
      // Allow only numbers
      val = val.replace(/[^0-9]/g, '');
      // Restrict to 6 digits optionally
      if (val.length > 6) val = val.substring(0, 6);
    } else {
      // Allow only letters, spaces, and basic punctuation for area and region
      val = val.replace(/[^a-zA-Z\s\-,]/g, '');
    }

    setSearchInput(val);

    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);

    if (!val.trim()) {
      return;
    }

    debounceTimerRef.current = setTimeout(() => {
      triggerSearch(val, activeTab);
    }, 300);
  };

  const handleSearchClick = () => {
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    triggerSearch(searchInput, activeTab);
  };

  const handleClear = () => {
    setSearchInput('');
    setResults([]);
    setHasSearched(false);
    setError(null);
    setSelectedLocationId(null);
    setHoveredLocationId(null);
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
  };

  const handlePopularClick = (area: string) => {
    const isRegion = area.includes('Bangalore');
    setActiveTab(isRegion ? 'region' : 'area');
    setSearchInput(area);
    setPopularLoading(area);
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    triggerSearch(area, isRegion ? 'region' : 'area');
  };

  return (
    <div className="min-h-screen bg-[#fcf9f8] text-[#1c1b1b] font-sans selection:bg-[#001e40] selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#fcf9f8]/90 backdrop-blur-md border-b border-[#c3c6d1]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="font-semibold text-2xl text-[#001e40]">Bangalore Pincode Explorer</div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#" className="font-bold text-[#001e40] px-4 py-2 bg-[#eae7e7] rounded-lg">Home</a>
            <a href="#" className="text-[#43474f] hover:text-[#001e40] px-4 py-2 font-medium transition-colors">Explore</a>
            <div className="flex items-center gap-2 ml-4">
              <button className="p-2 text-[#001e40] hover:bg-[#eae7e7] rounded-full transition-colors"><Info className="w-5 h-5" /></button>
              <button className="p-2 text-[#001e40] hover:bg-[#eae7e7] rounded-full transition-colors"><HelpCircle className="w-5 h-5" /></button>
            </div>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <section className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-[#001e40] mb-4 tracking-tight">Precision Navigation for Bangalore</h1>
          <p className="text-lg text-[#575f65] max-w-2xl mb-8">
            Access granular postal data across the tech hub. Find pincodes, post offices, and locations with surgical precision.
          </p>

          <div className="bg-white border border-[#c3c6d1] rounded-xl p-6 md:p-8 shadow-sm max-w-3xl">
            {/* Tabs */}
            <div className="flex gap-6 mb-6 border-b border-[#c3c6d1]">
              <button
                onClick={() => {
                  setActiveTab('pincode');
                  setSearchInput('');
                  setResults([]);
                  setHasSearched(false);
                  setSelectedLocationId(null);
                  setHoveredLocationId(null);
                }}
                className={`pb-4 font-semibold transition-colors ${activeTab === 'pincode' ? 'border-b-2 border-[#001e40] text-[#001e40]' : 'text-[#575f65] hover:text-[#001e40]'}`}
              >
                Search by Pincode
              </button>
              <button
                onClick={() => {
                  setActiveTab('area');
                  setSearchInput('');
                  setResults([]);
                  setHasSearched(false);
                  setSelectedLocationId(null);
                  setHoveredLocationId(null);
                }}
                className={`pb-4 font-semibold transition-colors ${activeTab === 'area' ? 'border-b-2 border-[#001e40] text-[#001e40]' : 'text-[#575f65] hover:text-[#001e40]'}`}
              >
                Search by Area
              </button>
              <button
                onClick={() => {
                  setActiveTab('region');
                  setSearchInput('');
                  setResults([]);
                  setHasSearched(false);
                  setSelectedLocationId(null);
                  setHoveredLocationId(null);
                }}
                className={`pb-4 font-semibold transition-colors ${activeTab === 'region' ? 'border-b-2 border-[#001e40] text-[#001e40]' : 'text-[#575f65] hover:text-[#001e40]'}`}
              >
                Search by Region
              </button>
            </div>

            {/* Input Group */}
            <div className="flex flex-col md:flex-row gap-4 items-end">
              <div className="flex-1 w-full relative">
                <label className="block text-sm font-medium text-[#575f65] mb-2">
                  {activeTab === 'pincode' ? 'Enter 6-digit Pincode' : activeTab === 'area' ? 'Enter Area Name' : 'Enter Region Name'}
                </label>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#737780] w-5 h-5" />
                  <input
                    type="text"
                    value={searchInput}
                    onChange={handleInputChange}
                    onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => e.key === 'Enter' && handleSearchClick()}
                    placeholder={activeTab === 'pincode' ? 'e.g. 560001' : activeTab === 'area' ? 'e.g. Indiranagar' : 'e.g. Bangalore South'}
                    className="w-full pl-12 pr-4 py-3 bg-white border border-[#c3c6d1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#001e40] focus:border-[#001e40] transition-all"
                  />
                </div>
              </div>
              <div className="flex gap-2 w-full md:w-auto">
                <button
                  onClick={handleClear}
                  className="px-4 md:px-6 py-3 border border-[#c3c6d1] text-[#575f65] rounded-lg hover:bg-[#f6f3f2] flex items-center justify-center transition-colors focus:ring-2 focus:ring-[#001e40] focus:outline-none"
                  title="Clear Search"
                >
                  <X className="w-5 h-5" />
                  <span className="hidden md:inline ml-2">Clear</span>
                </button>
                <button
                  onClick={handleSearchClick}
                  disabled={loading}
                  className="flex-1 md:flex-none bg-[#001e40] text-white font-semibold px-8 py-3 rounded-lg hover:bg-[#003366] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 focus:ring-2 focus:ring-[#001e40] focus:outline-none"
                >
                  {loading && !popularLoading ? 'Searching...' : 'Locate'}
                  <Target className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Two Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Results Area */}
          <div className="lg:col-span-8 space-y-6" ref={resultsRef}>
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-[#001e40]">Search Results</h2>
              <span className="text-sm text-[#575f65]">{hasSearched ? `${results.length} locations found` : 'Awaiting search'}</span>
            </div>

            {error ? (
              <div className="flex items-center justify-center p-8 border border-red-200 rounded-xl bg-red-50 text-red-700">
                <AlertCircle className="w-6 h-6 mr-3" />
                <span className="font-medium">{error}</span>
              </div>
            ) : !hasSearched ? (
              <div className="flex items-center justify-center p-12 border border-dashed border-[#c3c6d1] rounded-xl bg-white/50 text-[#575f65]">
                Enter a search query to view location details.
              </div>
            ) : results.length === 0 ? (
              <div className="flex items-center justify-center p-12 border border-dashed border-[#c3c6d1] rounded-xl bg-white/50 text-[#575f65]">
                No matching locations found.
              </div>
            ) : (
              <div className="space-y-4">
                {results.map((loc, idx) => (
                  <motion.div
                    key={loc.id}
                    onMouseEnter={() => setHoveredLocationId(loc.id)}
                    onMouseLeave={() => setHoveredLocationId(null)}
                    onClick={() => setSelectedLocationId(loc.id)}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    className={`bg-white border rounded-xl p-6 transition-all flex flex-col md:flex-row items-start gap-6 relative group cursor-pointer ${selectedLocationId === loc.id
                      ? 'border-[#001e40] shadow-md ring-1 ring-[#001e40]'
                      : hoveredLocationId === loc.id
                        ? 'border-[#001e40] shadow hover:shadow-md'
                        : 'border-[#c3c6d1]'
                      }`}
                  >
                    {/* Badge */}
                    <div className="bg-[#d5e3ff] text-[#1f477b] p-4 rounded-lg flex flex-col items-center justify-center min-w-25 shrink-0 border border-[#a7c8ff]/30">
                      <span className="text-xs uppercase tracking-wider font-semibold mb-1">Pincode</span>
                      <span className="text-xl font-bold">{loc.pincode}</span>
                    </div>

                    {/* Content */}
                    <div className="flex-1 w-full min-w-0">
                      <h3 className="text-xl font-bold text-[#001e40] mb-1 truncate">{loc.area}</h3>
                      <div className="relative group/tooltip inline-block max-w-full">
                        <p className="text-[#575f65] truncate pb-1 cursor-default">{loc.region}</p>
                        {/* Custom Tooltip */}
                        <div className="absolute left-0 bottom-full mb-1 hidden group-hover/tooltip:block bg-[#1c1b1b] text-white text-xs py-1.5 px-3 rounded shadow-lg whitespace-nowrap z-50">
                          {loc.region}
                          {/* Arrow */}
                          <div className="absolute top-full left-4 w-0 h-0 border-l-[5px] border-l-transparent border-t-[5px] border-t-[#1c1b1b] border-r-[5px] border-r-transparent"></div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-3 mt-3">
                        {loc.tags.map((tag, idx) => (
                          <span key={idx} className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#dbe3ea] text-[#40484d] rounded-full text-xs font-medium border border-[#c3c6d1]/50">
                            {tag.includes('Express') ? <Target className="w-3.5 h-3.5" /> : <Mail className="w-3.5 h-3.5" />}
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Map Button */}
                    <button className="md:absolute top-6 right-6 text-[#001e40] hover:bg-[#eae7e7] p-3 rounded-full transition-colors flex items-center justify-center self-end md:self-auto bg-[#f6f3f2] md:bg-transparent border md:border-transparent border-[#c3c6d1]">
                      <MapIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    </button>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 space-y-6">

            {/* Map Preview */}
            <div className="bg-[#eae7e7] rounded-xl overflow-hidden aspect-square relative border border-[#c3c6d1] group hover:shadow-lg transition-shadow">
              <Map
                locations={results}
                selectedLocationId={selectedLocationId}
                hoveredLocationId={hoveredLocationId}
                onMarkerClick={(id) => setSelectedLocationId(id)}
              />

              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm p-3 rounded-lg flex items-center justify-between border border-[#c3c6d1] opacity-90 group-hover:opacity-100 transition-opacity z-400 shadow-sm pointer-events-none">
                <span className="font-semibold text-sm text-[#001e40]">Interactive Map</span>
                <ExternalLink className="w-4 h-4 text-[#001e40]" />
              </div>
            </div>

            {/* Popular Areas */}
            <div className="bg-[#f6f3f2] border border-[#c3c6d1] rounded-xl p-6">
              <h3 className="font-semibold text-sm text-[#001e40] mb-4 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#001e40]" />
                Popular Areas & Regions
              </h3>
              <div className="flex flex-wrap gap-2">
                {['Indiranagar', 'Whitefield', 'Bangalore South', 'Koramangala', 'Bangalore East', 'MG Road', 'Electronic City', 'HSR Layout'].map((area) => (
                  <button
                    key={area}
                    onClick={() => handlePopularClick(area)}
                    disabled={!!popularLoading}
                    className={`px-3 py-1.5 bg-white border border-[#c3c6d1] rounded-lg text-sm transition-colors flex items-center gap-1.5 ${popularLoading === area
                      ? 'text-[#001e40] border-[#001e40] bg-[#f6f3f2]'
                      : popularLoading
                        ? 'text-[#a0a4ac] opacity-60 cursor-not-allowed'
                        : 'text-[#1c1b1b] hover:border-[#001e40] hover:text-[#001e40] active:scale-95'
                      }`}
                  >
                    {popularLoading === area && <Loader2 className="w-3.5 h-3.5 animate-spin text-[#001e40]" />}
                    {area}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#f0eded] border-t border-[#c3c6d1] mt-12">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col items-center md:items-start gap-1">
            <div className="font-bold text-sm text-[#001e40]">Bangalore Pincode Explorer</div>
            <div className="text-sm text-[#575f65]">
              © 2026 Bangalore Pincode Explorer. Precision utility for urban navigation.
            </div>
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-[#40484d] hover:text-[#001e40] transition-colors">Terms of Service</a>
            <a href="#" className="text-sm text-[#40484d] hover:text-[#001e40] transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-[#40484d] hover:text-[#001e40] transition-colors">Contact Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
