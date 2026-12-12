// Utrechtsestraat 59 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178791",
  origin: [121717.22,486319.94],
  groundHeight: 44.665,
  groundSamplePoints: [[-1.579,3.008],[-0.472,3.34],[-2.685,2.676],[-1.88,4.014]],
  groundNapM: 1.675,
  parts: [
  {
    vertices: [
      [1.258,1.596,-0.55],
      [3.274,2.201,-0.55],
      [3.884,0.169,-0.55],
      [1.868,-0.437,-0.55],
      [2.18,-1.481,-0.55],
      [-2.244,-2.809,-0.55],
      [-3.403,1.052,-0.55],
      [1.023,2.38,-0.55],
      [-3.403,1.052,2.873],
      [-2.244,-2.809,2.862],
      [2.18,-1.481,2.633],
      [1.868,-0.437,2.636],
      [3.274,2.201,2.537],
      [1.258,1.596,2.641],
      [3.884,0.169,2.531],
      [1.023,2.38,2.643],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [0,6,7],
      [0,2,3],
      [3,6,0],
      [6,3,5],
      [9,6,5],
      [6,9,8],
      [3,11,10],
      [10,4,3],
      [10,5,4],
      [5,10,9],
      [0,13,12],
      [12,1,0],
      [14,3,2],
      [3,14,11],
      [1,12,14],
      [14,2,1],
      [6,8,15],
      [15,7,6],
      [7,15,13],
      [13,0,7],
      [14,12,13],
      [9,10,11],
      [15,8,13],
      [11,14,13],
      [13,8,11],
      [9,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.274,2.201],[-3.403,1.051]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,1.92,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.403,1.051],[-2.245,-2.809]],
    margin: 0.32,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.17,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "utrechtsestraat-59-amsterdam",
  name: "Utrechtsestraat 59",
  description: "De gevel aan de waterzijde is circa 6,78 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02323/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
