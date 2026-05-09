import { Location } from './types';

export const getLocations = async (): Promise<Location[]> => {
  const res = await fetch('/api/locations');
  if (!res.ok) throw new Error('Failed to fetch');
  const data = await res.json();
  return data.data;
};

export const searchLocations = async (query: { pincode?: string; area?: string }): Promise<Location[]> => {
  const params = new URLSearchParams();
  if (query.pincode) params.append('pincode', query.pincode);
  if (query.area) params.append('area', query.area);
  
  const res = await fetch(`/api/locations/search?${params.toString()}`);
  if (!res.ok) throw new Error('Failed to fetch');
  const data = await res.json();
  return data.data;
};
