// Bos en Lommerplantsoen 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012243805",
  origin: [118216.97,487664.04],
  groundHeight: 44.936,
  groundSamplePoints: [[1.189,-3.664],[0.475,-3.894],[1.902,-3.434],[1.511,-4.663]],
  groundNapM: 1.946,
  parts: [
  {
    vertices: [
      [-0.653,-2.829,-0.55],
      [-2.192,1.932,-0.55],
      [0.662,2.853,-0.55],
      [2.202,-1.909,-0.55],
      [-0.653,-2.829,3.296],
      [2.202,-1.909,3.303],
      [0.662,2.853,3.293],
      [-2.192,1.932,3.286],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,0,3],
      [3,5,4],
      [2,6,3],
      [5,3,6],
      [1,7,2],
      [6,2,7],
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
    line: [[-2.192,1.923],[-0.653,-2.839]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.61,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "bos-en-lommerplantsoen-2-amsterdam",
  name: "Bos en Lommerplantsoen 2",
  description: "De gevel aan de waterzijde is circa 5,0 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_25_08_03_55_00038/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
