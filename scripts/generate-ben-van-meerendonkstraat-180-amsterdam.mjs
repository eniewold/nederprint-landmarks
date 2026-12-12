// Ben van Meerendonkstraat 180 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252047",
  origin: [129452.68,484594.61],
  groundHeight: 45.457,
  groundSamplePoints: [[4.772,5.456],[5.793,4.573],[3.75,6.339],[5.458,6.25]],
  groundNapM: 2.467,
  parts: [
  {
    vertices: [
      [-1.846,-6.209,-0.55],
      [-5.903,-2.644,-0.55],
      [1.847,6.201,-0.55],
      [5.362,3.117,-0.55],
      [5.932,2.671,-0.55],
      [-3.517,0.079,-0.55],
      [0.719,-3.28,-0.55],
      [0.719,-3.28,9.035],
      [0.719,-3.28,3.245],
      [5.932,2.671,9.1],
      [-1.846,-6.209,3.074],
      [5.362,3.117,9.093],
      [1.847,6.201,9.055],
      [-3.517,0.079,3.141],
      [-3.517,0.079,8.988],
      [-5.903,-2.644,2.982],
    ],
    faces: [
      [0,1,5],
      [5,2,3],
      [3,4,6],
      [6,0,5],
      [5,3,6],
      [4,9,8],
      [8,6,4],
      [7,8,9],
      [6,8,10],
      [10,0,6],
      [3,11,4],
      [9,4,11],
      [2,12,3],
      [11,3,12],
      [13,2,5],
      [13,14,12],
      [2,13,12],
      [14,13,8],
      [8,7,14],
      [15,5,1],
      [5,15,13],
      [15,1,0],
      [0,10,15],
      [11,12,14],
      [7,9,11],
      [11,14,7],
      [8,13,10],
      [15,10,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.932,2.669],[1.846,6.2]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.79,0.72],[3.98,5.68,0.65],[6.69,8.38,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.02,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "ben-van-meerendonkstraat-180-amsterdam",
  name: "Ben van Meerendonkstraat 180",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-19_11-04-07_04557/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
