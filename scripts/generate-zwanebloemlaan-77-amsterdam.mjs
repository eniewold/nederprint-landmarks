// Zwanebloemlaan 77 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012162006",
  origin: [128300.19,485202.33],
  groundHeight: 43.506,
  groundSamplePoints: [[5.685,6.475],[4.494,7.524],[6.877,5.426],[6.379,7.263]],
  groundNapM: 0.516,
  parts: [
  {
    vertices: [
      [2.571,7.381,-0.55],
      [7.178,3.36,-0.55],
      [5.911,1.939,-0.55],
      [-2.419,-7.57,-0.55],
      [-7.171,-3.382,-0.55],
      [2.402,7.545,-0.55],
      [-6.935,-3.59,-0.55],
      [-1.257,-6.244,-0.55],
      [2.402,7.545,9.643],
      [-7.171,-3.382,9.64],
      [-6.935,-3.59,9.637],
      [-6.935,-3.59,6.503],
      [-1.257,-6.244,6.39],
      [-1.257,-6.244,9.573],
      [5.911,1.939,9.575],
      [-2.419,-7.57,6.404],
      [2.571,7.381,9.641],
      [7.178,3.36,9.576],
    ],
    faces: [
      [0,6,4],
      [4,5,0],
      [0,1,2],
      [6,7,3],
      [2,6,0],
      [6,2,7],
      [9,5,4],
      [5,9,8],
      [13,11,12],
      [11,13,10],
      [2,14,12],
      [12,7,2],
      [13,12,14],
      [7,12,3],
      [15,3,12],
      [15,6,3],
      [6,15,11],
      [11,4,6],
      [11,10,9],
      [4,11,9],
      [5,8,16],
      [16,0,5],
      [1,17,14],
      [14,2,1],
      [0,16,17],
      [17,1,0],
      [15,12,11],
      [10,13,14],
      [8,9,16],
      [14,17,16],
      [10,16,9],
      [14,16,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.177,3.364],[2.41,7.559]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.97,0.72],[4.16,6.03,0.65],[7.04,8.91,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.55,
    sill: false,
    ledge: 3.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-77-amsterdam",
  name: "Zwanebloemlaan 77",
  description: "De gevel aan de waterzijde is circa 6,35 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000091/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
