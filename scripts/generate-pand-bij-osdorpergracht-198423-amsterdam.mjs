// Pand bij Osdorpergracht (198423) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012198423",
  origin: [115570.43,486126.82],
  groundHeight: 42.206,
  groundSamplePoints: [[0.045,-2.898],[0.775,-2.887],[-0.685,-2.91],[0.062,-3.948]],
  groundNapM: -0.784,
  parts: [
  {
    vertices: [
      [-1.483,1.524,-0.55],
      [1.436,1.572,-0.55],
      [1.483,-1.519,-0.55],
      [-1.438,-1.566,-0.55],
      [1.436,1.572,2.634],
      [-1.483,1.524,2.645],
      [1.483,-1.519,2.619],
      [-1.438,-1.566,2.629],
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
    line: [[-1.437,-1.572],[1.483,-1.525]],
    margin: 0.23,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.94,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-osdorpergracht-198423-amsterdam",
  name: "Pand bij Osdorpergracht (198423)",
  description: "De gevel aan de waterzijde is circa 2,92 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_24_09_11_56_00754/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
