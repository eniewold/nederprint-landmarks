// Hoekenes 82 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012095247",
  origin: [115142.26,485208.89],
  groundHeight: 42.551,
  groundSamplePoints: [[-0.012,-5.829]],
  groundNapM: -0.439,
  parts: [
  {
    vertices: [
      [5.183,1.188,-0.55],
      [6.008,-1.404,-0.55],
      [-2.992,-4.272,-0.55],
      [-3.89,-1.697,-0.55],
      [-4.311,-1.834,-0.55],
      [-4.714,-0.553,-0.55],
      [-6.164,-1.014,-0.55],
      [-6.778,0.91,-0.55],
      [3.678,4.254,-0.55],
      [4.707,1.035,-0.55],
      [3.678,4.254,5.63],
      [-6.778,0.91,5.739],
      [-6.164,-1.014,5.69],
      [-4.714,-0.553,5.675],
      [-4.311,-1.834,5.643],
      [-3.89,-1.697,5.638],
      [-2.992,-4.272,5.571],
      [6.008,-1.404,5.477],
      [5.183,1.188,5.543],
      [4.707,1.035,5.548],
    ],
    faces: [
      [9,1,2],
      [3,4,5],
      [5,6,7],
      [3,8,9],
      [1,9,0],
      [8,5,7],
      [9,2,3],
      [8,3,5],
      [7,11,10],
      [10,8,7],
      [12,7,6],
      [7,12,11],
      [13,6,5],
      [6,13,12],
      [14,5,4],
      [5,14,13],
      [15,4,3],
      [4,15,14],
      [16,3,2],
      [3,16,15],
      [0,18,17],
      [17,1,0],
      [9,19,18],
      [18,0,9],
      [8,10,19],
      [19,9,8],
      [17,2,1],
      [2,17,16],
      [13,14,15],
      [11,12,13],
      [19,10,15],
      [17,18,19],
      [15,16,19],
      [11,13,10],
      [17,19,16],
      [13,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.999,1.5],[-3.004,-4.222]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.5,0.72],[3.69,4.92,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.56,
    sill: false,
    ledge: 3.02,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoekenes-82-amsterdam",
  name: "Hoekenes 82",
  description: "De gevel aan de waterzijde is circa 6,06 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000291/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
