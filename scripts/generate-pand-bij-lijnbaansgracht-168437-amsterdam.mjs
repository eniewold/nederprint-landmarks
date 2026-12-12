// Pand bij Lijnbaansgracht (168437) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168437",
  origin: [120247.75,487496.85],
  groundHeight: 43.358,
  groundSamplePoints: [[0.408,-3.655],[-0.743,-3.345]],
  groundNapM: 0.368,
  courts: 0,
  parts: [
  {
    vertices: [
      [-2.69,-1.43,-0.55],
      [-2.004,2.624,-0.55],
      [2.523,1.521,-0.55],
      [2.362,0.789,-0.55],
      [2.714,0.71,-0.55],
      [1.914,-2.67,-0.55],
      [2.714,0.71,2.083],
      [2.362,0.789,2.111],
      [1.914,-2.67,2.073],
      [-2.004,2.624,2.476],
      [-2.69,-1.43,2.444],
      [2.523,1.521,2.113],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [3,7,6],
      [6,4,3],
      [4,6,8],
      [8,5,4],
      [10,1,0],
      [1,10,9],
      [1,9,11],
      [11,2,1],
      [2,11,7],
      [7,3,2],
      [8,0,5],
      [0,8,10],
      [11,9,7],
      [8,6,7],
      [10,7,9],
      [10,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.069,2.239],[-2.625,-1.045]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,1.75,0.72]],
    depth: 0.12,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-lijnbaansgracht-168437-amsterdam",
  name: "Pand bij Lijnbaansgracht (168437)",
  description: "De gevel aan de waterzijde is circa 3,33 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01008/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
