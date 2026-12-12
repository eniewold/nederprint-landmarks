// Pand bij Osdorpergracht (198416) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012198416",
  origin: [115561.66,486126.68],
  groundHeight: 42.187,
  groundSamplePoints: [[0.045,-2.899],[-0.685,-2.91],[0.775,-2.887],[0.062,-3.949]],
  groundNapM: -0.803,
  parts: [
  {
    vertices: [
      [-1.483,1.524,-0.55],
      [1.438,1.571,-0.55],
      [1.483,-1.519,-0.55],
      [-1.437,-1.566,-0.55],
      [1.438,1.571,2.653],
      [-1.483,1.524,2.643],
      [1.483,-1.519,2.661],
      [-1.437,-1.566,2.65],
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
    line: [[-1.436,-1.572],[1.484,-1.526]],
    margin: 0.23,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.97,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-osdorpergracht-198416-amsterdam",
  name: "Pand bij Osdorpergracht (198416)",
  description: "De gevel aan de waterzijde is circa 2,92 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_24_09_11_56_00752/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
