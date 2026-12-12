// Peter Wotkehof 11 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239012",
  origin: [128259.68,485715.61],
  groundHeight: 43.904,
  groundSamplePoints: [[0.734,4.533],[1.44,5.31]],
  groundNapM: 0.914,
  parts: [
  {
    vertices: [
      [5.38,-1.518,-0.55],
      [2.018,-5.218,-0.55],
      [-5.39,1.513,-0.55],
      [-2.025,5.212,-0.55],
      [1.696,-4.926,-0.55],
      [3.492,0.198,-0.55],
      [0.428,-3.206,12.581],
      [0.428,-3.206,6.787],
      [3.492,0.198,6.785],
      [3.492,0.198,9.912],
      [2.038,-4.564,12.569],
      [2.038,-4.564,6.914],
      [-5.39,1.513,9.921],
      [1.696,-4.926,6.913],
      [1.696,-4.926,9.924],
      [-2.025,5.212,9.96],
      [2.018,-5.218,6.94],
      [5.38,-1.518,6.939],
    ],
    faces: [
      [5,2,3],
      [4,5,0],
      [0,1,4],
      [2,5,4],
      [8,9,6],
      [6,7,8],
      [7,6,11],
      [10,11,6],
      [13,2,4],
      [13,14,12],
      [2,13,12],
      [12,3,2],
      [3,12,15],
      [13,4,1],
      [1,16,13],
      [0,17,1],
      [16,1,17],
      [5,8,0],
      [17,0,8],
      [3,15,8],
      [8,5,3],
      [9,8,15],
      [11,10,14],
      [14,13,11],
      [9,15,6],
      [14,10,6],
      [12,6,15],
      [12,14,6],
      [8,7,11],
      [16,17,11],
      [11,13,16],
      [8,11,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.025,5.216],[-5.391,1.517]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,2.62,0.72],[3.81,5.1,0.65],[6.11,7.41,0.65],[8.42,9.72,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.08,
    sill: false,
    ledge: 2.86,
  },
];

await canalBuilding(survey, facades, {
  slug: "peter-wotkehof-11-amsterdam",
  name: "Peter Wotkehof 11",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000543/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
