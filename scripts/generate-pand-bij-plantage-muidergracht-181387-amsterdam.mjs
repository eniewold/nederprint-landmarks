// Pand bij Plantage Muidergracht (181387) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181387",
  origin: [122846.08,486232.09],
  groundHeight: 43.086,
  groundSamplePoints: [[-0.982,3.132],[-2.525,2.65],[0.561,3.614],[-1.295,4.134]],
  groundNapM: 0.096,
  parts: [
  {
    vertices: [
      [-2.515,-2.807,-0.55],
      [-3.667,0.879,-0.55],
      [2.503,2.806,-0.55],
      [3.654,-0.881,-0.55],
      [-2.515,-2.807,2.956],
      [3.654,-0.881,2.97],
      [2.503,2.806,3.214],
      [-3.667,0.879,3.2],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,0,3],
      [3,5,4],
      [2,6,5],
      [5,3,2],
      [1,7,2],
      [6,2,7],
      [4,1,0],
      [1,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.506,2.807],[-3.665,0.88]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.51,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-plantage-muidergracht-181387-amsterdam",
  name: "Pand bij Plantage Muidergracht (181387)",
  description: "De gevel aan de waterzijde is circa 6,46 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00077/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
