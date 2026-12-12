// Utrechtsestraat 117 · pand 182594 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182594",
  origin: [121760.15,486133.67],
  groundHeight: 45.343,
  groundSamplePoints: [[-0.896,3.028],[-0.177,3.253],[-1.615,2.803]],
  groundNapM: 2.353,
  parts: [
  {
    vertices: [
      [1.931,-1.284,-0.55],
      [-0.937,-2.19,-0.55],
      [-1.93,1.291,-0.55],
      [0.945,2.191,-0.55],
      [1.931,-1.284,3.224],
      [0.945,2.191,3.155],
      [-1.93,1.291,3.141],
      [-0.937,-2.19,3.209],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,0],
      [4,0,5],
      [2,6,3],
      [5,3,6],
      [6,2,1],
      [1,7,6],
      [7,1,0],
      [0,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.945,2.19],[-1.93,1.29]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.47,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.93,1.29],[-0.938,-2.192]],
    margin: 0.29,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.48,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "utrechtsestraat-117-12182594-amsterdam",
  name: "Utrechtsestraat 117 · pand 182594",
  description: "De gevel aan de waterzijde is circa 3,01 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_01168/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
