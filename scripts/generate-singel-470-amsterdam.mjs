// Singel 470 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176251",
  origin: [121097.44,486717.42],
  groundHeight: 44.932,
  groundSamplePoints: [[2.376,1.957],[1.7,2.767],[3.052,1.148],[3.182,2.63]],
  groundNapM: 1.942,
  courts: 0,
  parts: [
  {
    vertices: [
      [2.693,-0.522,-0.55],
      [0.033,-2.734,-0.55],
      [-2.709,0.559,-0.55],
      [-0.011,2.717,-0.55],
      [0.033,-2.734,2.476],
      [2.693,-0.522,2.359],
      [-0.011,2.717,2.412],
      [-2.709,0.559,2.529],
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
    line: [[-0.316,2.473],[-2.404,0.803]],
    margin: 0.21,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.77,0.72]],
    depth: 0.12,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "singel-470-amsterdam",
  name: "Singel 470",
  description: "De gevel aan de waterzijde is circa 2,67 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00630/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
