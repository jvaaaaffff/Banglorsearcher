import { Request, Response } from "express";
import { locations } from "../data/mockData.ts";

export const getLocations = (req: Request, res: Response) => {
  res.json({
    success: true,
    data: locations
  });
};

export const searchLocation = (req: Request, res: Response) => {
  const { pincode, area } = req.query;

  let results = locations;

  if (pincode && typeof pincode === 'string') {
    results = results.filter(loc => loc.pincode === pincode);
  }

  if (area && typeof area === 'string') {
    const searchArea = area.toLowerCase();
    results = results.filter(loc => 
      loc.area.toLowerCase().includes(searchArea) || 
      loc.region.toLowerCase().includes(searchArea)
    );
  }

  res.json({
    success: true,
    data: results
  });
};
