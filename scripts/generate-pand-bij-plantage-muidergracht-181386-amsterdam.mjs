// Pand bij Plantage Muidergracht (181386) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181386",
  origin: [122840.22,486229.14],
  groundHeight: 43.062,
  groundSamplePoints: [[-1.293,4.155],[-2.836,3.673],[0.25,4.637],[-1.606,5.157]],
  groundNapM: 0.072,
  parts: [
  {
    vertices: [
      [2.193,3.829,-0.55],
      [3.981,-1.897,-0.55],
      [-2.191,-3.824,-0.55],
      [-3.98,1.902,-0.55],
      [-2.191,-3.824,2.492],
      [3.981,-1.897,2.513],
      [-3.98,1.902,3.18],
      [2.193,3.829,3.202],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,2,1],
      [1,5,4],
      [4,3,2],
      [3,4,6],
      [3,6,0],
      [7,0,6],
      [0,7,5],
      [5,1,0],
      [6,4,7],
      [5,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.195,3.83],[-3.977,1.903]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.48,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-plantage-muidergracht-181386-amsterdam",
  name: "Pand bij Plantage Muidergracht (181386)",
  description: "De gevel aan de waterzijde is circa 6,47 m breed. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00078/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
