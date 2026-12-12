// Pand bij Plantage Muidergracht (181346) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181346",
  origin: [122869.59,486239.43],
  groundHeight: 43.175,
  groundSamplePoints: [[-0.982,3.133],[-0.027,3.431],[-1.936,2.835],[-1.295,4.135]],
  groundNapM: 0.185,
  parts: [
  {
    vertices: [
      [2.48,-1.247,-0.55],
      [-1.341,-2.44,-0.55],
      [-2.492,1.248,-0.55],
      [1.327,2.439,-0.55],
      [-1.341,-2.44,2.877],
      [2.48,-1.247,2.852],
      [1.327,2.439,3.342],
      [-2.492,1.248,3.367],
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
    line: [[1.33,2.44],[-2.489,1.248]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.64,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-plantage-muidergracht-181346-amsterdam",
  name: "Pand bij Plantage Muidergracht (181346)",
  description: "De gevel aan de waterzijde is circa 4,0 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00072/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
