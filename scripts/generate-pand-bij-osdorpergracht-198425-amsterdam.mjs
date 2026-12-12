// Pand bij Osdorpergracht (198425) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012198425",
  origin: [115564.58,486126.72],
  groundHeight: 42.188,
  groundSamplePoints: [[0.046,-2.892],[0.776,-2.881],[-0.684,-2.904],[0.063,-3.942]],
  groundNapM: -0.802,
  parts: [
  {
    vertices: [
      [-1.482,1.531,-0.55],
      [1.437,1.577,-0.55],
      [1.484,-1.512,-0.55],
      [-1.437,-1.559,-0.55],
      [1.437,1.577,2.667],
      [-1.482,1.531,2.66],
      [1.484,-1.512,2.629],
      [-1.437,-1.559,2.622],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.436,-1.566],[1.484,-1.519]],
    margin: 0.23,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.95,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-osdorpergracht-198425-amsterdam",
  name: "Pand bij Osdorpergracht (198425)",
  description: "De gevel aan de waterzijde is circa 2,92 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_24_09_11_56_00753/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
