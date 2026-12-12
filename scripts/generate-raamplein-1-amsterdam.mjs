// Raamplein 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169922",
  origin: [120454.58,486632.26],
  groundHeight: 44.657,
  groundSamplePoints: [[-1.038,2.5],[-1.796,2.197],[-0.281,2.804],[-1.429,3.475]],
  groundNapM: 1.667,
  parts: [
  {
    vertices: [
      [2.05,-0.638,-0.55],
      [-0.98,-1.852,-0.55],
      [-2.051,0.637,-0.55],
      [0.979,1.851,-0.55],
      [-0.98,-1.852,2.613],
      [2.05,-0.638,2.611],
      [0.979,1.851,2.639],
      [-2.051,0.637,2.641],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.979,1.855],[-2.051,0.64]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.96,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "raamplein-1-amsterdam",
  name: "Raamplein 1",
  description: "De gevel aan de waterzijde is circa 3,26 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01848/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
