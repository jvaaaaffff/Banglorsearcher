import { MapContainer, TileLayer, Marker, Popup, useMap, Circle, FeatureGroup } from 'react-leaflet';
import { useEffect } from 'react';
import { Location } from '../types';
import L from 'leaflet';

// Fix typical Leaflet icon issue with React
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl,
  iconRetinaUrl,
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  tooltipAnchor: [16, -28],
  shadowSize: [41, 41]
});

const HoveredIcon = L.icon({
  iconUrl,
  iconRetinaUrl,
  shadowUrl,
  iconSize: [30, 48],
  iconAnchor: [15, 48],
  popupAnchor: [1, -40],
  tooltipAnchor: [20, -32],
  shadowSize: [48, 48]
});

L.Marker.prototype.options.icon = DefaultIcon;

function MapEffect({ locations, selectedId }: { locations: Location[], selectedId: string | null }) {
  const map = useMap();
  useEffect(() => {
    if (locations.length === 1) {
      map.flyTo([locations[0].lat, locations[0].lng], 14, { duration: 1 });
    } else if (selectedId) {
      const selected = locations.find(l => l.id === selectedId);
      if (selected) {
        map.flyTo([selected.lat, selected.lng], 14, { duration: 1 });
      }
    } else if (locations.length > 1) {
      const bounds = L.latLngBounds(locations.map(l => [l.lat, l.lng]));
      map.fitBounds(bounds, { padding: [50, 50] });
    } else if (locations.length === 0) {
       map.setView([12.9716, 77.5946], 11);
    }
  }, [locations, selectedId, map]);
  
  return null;
}

interface MapProps {
  locations: Location[];
  selectedLocationId?: string | null;
  hoveredLocationId?: string | null;
  onMarkerClick?: (id: string) => void;
}

export default function Map({ locations, selectedLocationId, hoveredLocationId, onMarkerClick }: MapProps) {
  // Default to Bangalore center if no locations
  const defaultCenter: [number, number] = [12.9716, 77.5946];
  const center: [number, number] = locations.length > 0 
    ? [locations[0].lat, locations[0].lng] 
    : defaultCenter;
    
  const zoom = locations.length > 0 ? 13 : 11;

  const getPathOptions = (locId: string) => {
    const isSelected = locId === selectedLocationId;
    const isHovered = locId === hoveredLocationId && !isSelected;

    if (isSelected) {
      return { color: '#001e40', fillColor: '#00a8ff', fillOpacity: 0.4, weight: 4, dashArray: '' };
    }
    if (isHovered) {
      return { 
        color: '#001e40', 
        fillColor: '#00a8ff', 
        fillOpacity: 0.25, 
        weight: 3, 
        dashArray: '', 
        className: 'pulse-circle-hover' 
      };
    }
    return { color: '#001e40', fillColor: '#003366', fillOpacity: 0.15, weight: 2, dashArray: '5, 5' };
  };

  return (
    <MapContainer 
      center={center} 
      zoom={zoom} 
      style={{ height: '100%', width: '100%', zIndex: 10 }}
      zoomControl={false}
    >
      <MapEffect locations={locations} selectedId={selectedLocationId ?? null} />
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
      />
      {locations.map((loc) => {
        const isSelected = loc.id === selectedLocationId;
        const isHovered = loc.id === hoveredLocationId && !isSelected;
        const isActive = isSelected || isHovered;
        
        return (
          <FeatureGroup key={loc.id}>
            <Circle 
              center={[loc.lat, loc.lng]} 
              pathOptions={getPathOptions(loc.id)} 
              radius={isSelected ? 2000 : (isHovered ? 1700 : 1500)} 
            />
            <Marker 
              position={[loc.lat, loc.lng]}
              icon={isActive ? HoveredIcon : DefaultIcon}
              eventHandlers={{
                click: () => onMarkerClick?.(loc.id)
              }}
            >
              <Popup>
                <div className="font-sans min-w-[150px]">
                  <strong className="block text-[#001e40] mb-1 text-base">{loc.area} ({loc.pincode})</strong>
                  <span className="text-sm text-[#575f65]">{loc.region}</span>
                </div>
              </Popup>
            </Marker>
          </FeatureGroup>
        );
      })}
    </MapContainer>
  );
}
