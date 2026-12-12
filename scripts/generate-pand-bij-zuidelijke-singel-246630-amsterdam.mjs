// Pand bij Zuidelijke Singel (246630) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246630",
  origin: [121906.45,491201.28],
  groundHeight: 44.449,
  groundSamplePoints: [[-2.667,3.42],[-2.174,3.805],[-3.16,3.036],[-3.313,4.248]],
  groundNapM: 1.459,
  parts: [
  {
    vertices: [
      [-2.821,1.603,-0.55],
      [-0.851,3.141,-0.55],
      [2.83,-1.579,-0.55],
      [0.86,-3.117,-0.55],
      [-2.821,1.603,2.944],
      [-0.851,3.141,2.926],
      [2.83,-1.579,2.935],
      [0.86,-3.117,2.953],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,4,5],
      [5,1,0],
      [1,5,2],
      [6,2,5],
      [4,0,3],
      [3,7,4],
      [6,3,2],
      [3,6,7],
      [5,4,6],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.822,1.587],[0.86,-3.132]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.26,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-zuidelijke-singel-246630-amsterdam",
  name: "Pand bij Zuidelijke Singel (246630)",
  description: "De gevel aan de waterzijde is circa 5,99 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01447/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
