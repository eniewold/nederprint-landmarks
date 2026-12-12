// Pand bij Osdorpergracht (198426) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012198426",
  origin: [115546.95,486126.44],
  groundHeight: 42.212,
  groundSamplePoints: [[0.037,-2.894],[-0.758,-2.907],[0.832,-2.882],[0.054,-3.944]],
  groundNapM: -0.778,
  parts: [
  {
    vertices: [
      [-1.604,1.527,-0.55],
      [1.56,1.577,-0.55],
      [1.606,-1.512,-0.55],
      [-1.576,-1.563,-0.55],
      [1.56,1.577,2.605],
      [-1.604,1.527,2.65],
      [1.606,-1.512,2.598],
      [-1.576,-1.563,2.643],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.575,-1.57],[1.606,-1.519]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.93,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-osdorpergracht-198426-amsterdam",
  name: "Pand bij Osdorpergracht (198426)",
  description: "De gevel aan de waterzijde is circa 3,18 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_24_09_11_56_00749/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
