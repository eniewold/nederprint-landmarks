// Pand bij Osdorpergracht (198422) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012198422",
  origin: [115573.35,486126.86],
  groundHeight: 42.219,
  groundSamplePoints: [[0.039,-2.892],[0.767,-2.88],[-0.688,-2.903],[0.056,-3.942]],
  groundNapM: -0.771,
  parts: [
  {
    vertices: [
      [-1.484,1.532,-0.55],
      [1.426,1.577,-0.55],
      [1.472,-1.512,-0.55],
      [-1.437,-1.559,-0.55],
      [1.426,1.577,2.629],
      [-1.484,1.532,2.628],
      [1.472,-1.512,2.612],
      [-1.437,-1.559,2.612],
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
    line: [[-1.437,-1.565],[1.473,-1.519]],
    margin: 0.23,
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
  slug: "pand-bij-osdorpergracht-198422-amsterdam",
  name: "Pand bij Osdorpergracht (198422)",
  description: "De gevel aan de waterzijde is circa 2,91 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_24_09_11_56_00755/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
