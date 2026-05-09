export interface Location {
  id: string;
  pincode: string;
  area: string;
  region: string;
  tags: string[];
  lat: number;
  lng: number;
}

export const locations: Location[] = [
  {
    id: "1",
    pincode: "560038",
    area: "Indiranagar",
    region: "HAL 2nd Stage, Bangalore East",
    tags: ["Sub Post Office", "Express Delivery"],
    lat: 12.9784,
    lng: 77.6408
  },
  {
    id: "2",
    pincode: "560095",
    area: "Koramangala",
    region: "4th Block, Bangalore South",
    tags: ["Head Post Office"],
    lat: 12.9352,
    lng: 77.6245
  },
  {
    id: "3",
    pincode: "560001",
    area: "MG Road",
    region: "Mahatma Gandhi Road, Bangalore Central",
    tags: ["Head Post Office", "Express Delivery"],
    lat: 12.9719,
    lng: 77.6015
  },
  {
    id: "4",
    pincode: "560066",
    area: "Whitefield",
    region: "Bangalore East",
    tags: ["Sub Post Office"],
    lat: 12.9698,
    lng: 77.7499
  },
  {
    id: "5",
    pincode: "560100",
    area: "Electronic City",
    region: "Bangalore South",
    tags: ["Sub Post Office", "Express Delivery"],
    lat: 12.8452,
    lng: 77.6602
  },
  {
    id: "6",
    pincode: "560102",
    area: "HSR Layout",
    region: "Bangalore South",
    tags: ["Sub Post Office"],
    lat: 12.9081,
    lng: 77.6476
  },
  {
    id: "7",
    pincode: "560011",
    area: "Jayanagar",
    region: "Bangalore South",
    tags: ["Head Post Office"],
    lat: 12.9299,
    lng: 77.5826
  }
];

