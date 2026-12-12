// Scheepsbouwweg 131 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249145",
  origin: [121795.04,491058.99],
  groundHeight: 44.246,
  groundSamplePoints: [[7.532,-2.085],[7.231,-3.171],[7.832,-0.999],[6.52,-1.805]],
  groundNapM: 1.256,
  parts: [
  {
    vertices: [
      [5.82,0.741,-0.55],
      [4.618,-3.602,-0.55],
      [-5.818,-0.711,-0.55],
      [-4.614,3.63,-0.55],
      [-1.973,2.899,-0.55],
      [-3.189,-1.439,-0.55],
      [-1.973,2.899,6.913],
      [-1.973,2.899,3.572],
      [-3.189,-1.439,3.597],
      [-3.189,-1.439,6.934],
      [-4.614,3.63,3.633],
      [4.618,-3.602,7.035],
      [-5.818,-0.711,3.657],
      [5.82,0.741,7.014],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [6,7,8],
      [8,9,6],
      [3,10,7],
      [7,4,3],
      [8,5,1],
      [8,11,9],
      [11,8,1],
      [8,2,5],
      [2,8,12],
      [10,3,2],
      [2,12,10],
      [0,13,1],
      [11,1,13],
      [7,6,13],
      [0,4,7],
      [7,13,0],
      [8,7,10],
      [10,12,8],
      [9,11,6],
      [13,6,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.618,-3.617],[5.819,0.726]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.21,0.72],[4.4,6.34,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.98,
    sill: false,
    ledge: 3.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-131-amsterdam",
  name: "Scheepsbouwweg 131",
  description: "De gevel aan de waterzijde is circa 4,51 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_01398/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
