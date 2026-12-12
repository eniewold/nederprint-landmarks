// Pand bij Polygoongracht (248100) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012248100",
  origin: [128809.99,485354.11],
  groundHeight: 44.661,
  groundSamplePoints: [[-1.881,-2.149],[-2.259,-1.82],[-1.503,-2.477],[-2.57,-2.941]],
  groundNapM: 1.671,
  parts: [
  {
    vertices: [
      [0.234,1.787,-0.55],
      [1.747,0.476,-0.55],
      [-0.24,-1.79,-0.55],
      [-1.752,-0.476,-0.55],
      [1.747,0.476,2.487],
      [0.234,1.787,2.482],
      [-0.24,-1.79,2.511],
      [-1.752,-0.476,2.506],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[-1.751,-0.473],[-0.24,-1.786]],
    margin: 0.16,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.83,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-polygoongracht-248100-amsterdam",
  name: "Pand bij Polygoongracht (248100)",
  description: "De gevel aan de waterzijde is circa 2,0 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-46-33_01113/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
