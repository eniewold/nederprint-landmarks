// Jan Vrijmanstraat 39 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012165897",
  origin: [128707.27,484827.41],
  groundHeight: 44.968,
  groundSamplePoints: [[4.512,5.149],[5.529,4.258],[3.496,6.04],[5.204,5.938]],
  groundNapM: 1.978,
  courts: 0,
  parts: [
  {
    vertices: [
      [1.591,5.916,-0.55],
      [5.656,2.353,-0.55],
      [-1.606,-5.912,-0.55],
      [-5.658,-2.367,-0.55],
      [3.893,0.347,-0.55],
      [0.119,-3.949,-0.55],
      [2.304,1.302,11.797],
      [2.304,1.302,9.106],
      [0.226,3.608,9.039],
      [0.226,3.608,11.792],
      [3.893,0.347,9.132],
      [5.656,2.353,9.066],
      [3.893,0.347,11.799],
      [0.119,-3.949,11.817],
      [0.119,-3.949,9.275],
      [1.591,5.916,8.963],
      [-5.658,-2.367,9.239],
      [-1.606,-5.912,9.34],
      [-2.274,-2.062,11.814],
      [-2.274,-2.062,9.221],
    ],
    faces: [
      [3,5,2],
      [4,3,0],
      [0,1,4],
      [3,4,5],
      [8,9,7],
      [6,7,9],
      [1,11,4],
      [10,4,11],
      [7,6,10],
      [12,10,6],
      [10,12,14],
      [5,4,10],
      [13,14,12],
      [14,5,10],
      [15,0,3],
      [3,16,15],
      [0,15,1],
      [11,1,15],
      [16,3,2],
      [2,17,16],
      [18,19,14],
      [14,13,18],
      [9,8,19],
      [19,18,9],
      [5,14,2],
      [17,2,14],
      [13,12,6],
      [9,18,6],
      [13,6,18],
      [10,11,7],
      [8,7,15],
      [17,14,19],
      [11,15,7],
      [16,17,19],
      [8,15,16],
      [16,19,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.655,2.352],[1.59,5.915]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.77,0.72],[3.96,5.63,0.65],[6.64,8.32,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.96,
    sill: false,
    ledge: 3.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "jan-vrijmanstraat-39-amsterdam",
  name: "Jan Vrijmanstraat 39",
  description: "De gevel aan de waterzijde is circa 5,41 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-19_11-04-07_03010/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
