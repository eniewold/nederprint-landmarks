// Bloemgracht 7 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173342",
  origin: [120640.14,487573.33],
  groundHeight: 43.472,
  groundSamplePoints: [[-1.806,4.761],[-0.714,5.2],[-2.897,4.323],[-2.198,5.736]],
  groundNapM: 0.482,
  parts: [
  {
    vertices: [
      [3.512,-2.7,-0.55],
      [-0.898,-4.336,-0.55],
      [-3.484,2.639,-0.55],
      [-3.389,2.719,-0.55],
      [0.883,4.394,-0.55],
      [1.634,-3.398,-0.55],
      [-1.088,3.622,-0.55],
      [2.426,0.231,-0.55],
      [2.657,-3.019,-0.55],
      [3.512,-2.7,13.067],
      [2.426,0.231,11.459],
      [2.426,0.231,13.04],
      [1.831,-0.938,13.067],
      [2.657,-3.019,13.085],
      [1.634,-3.398,14.858],
      [-1.088,3.622,14.695],
      [-3.389,2.719,10.575],
      [0.883,4.394,11.255],
      [-3.484,2.639,10.381],
      [-0.898,-4.336,10.356],
    ],
    faces: [
      [7,1,2],
      [7,3,6],
      [6,4,7],
      [7,0,8],
      [1,7,5],
      [3,7,2],
      [5,7,8],
      [10,11,9],
      [0,7,10],
      [10,9,0],
      [11,10,12],
      [9,8,0],
      [8,9,13],
      [13,5,8],
      [5,13,14],
      [3,16,6],
      [15,6,16],
      [6,15,17],
      [17,4,6],
      [2,18,3],
      [16,3,18],
      [19,2,1],
      [2,19,18],
      [4,17,7],
      [10,7,17],
      [19,1,5],
      [5,14,19],
      [9,11,12],
      [12,13,9],
      [14,15,16],
      [16,18,19],
      [19,14,16],
      [10,17,15],
      [14,13,12],
      [12,10,15],
      [15,14,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.881,4.387],[-3.485,2.631]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.35,0.72],[5.43,7.93,0.58],[8.83,11.34,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 11.98,
    sill: true,
    ledge: 4.87,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemgracht-7-amsterdam",
  name: "Bloemgracht 7",
  description: "De gevel aan de waterzijde is circa 4,71 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00707/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
