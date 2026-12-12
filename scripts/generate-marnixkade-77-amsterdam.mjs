// Marnixkade 77 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174195",
  origin: [120320.37,487842.66],
  groundHeight: 43.194,
  groundSamplePoints: [[-6.435,2.498],[-5.863,3.951],[-7.008,1.044],[-7.412,2.883]],
  groundNapM: 0.204,
  parts: [
  {
    vertices: [
      [-6.32,-0.914,-0.55],
      [-4.029,4.9,-0.55],
      [6.095,0.981,-0.55],
      [4.946,-1.639,-0.55],
      [5.291,-1.77,-0.55],
      [4.046,-4.928,-0.55],
      [-5.967,-0.019,-0.55],
      [-3.555,4.716,-0.55],
      [4.046,-4.928,14.189],
      [5.291,-1.77,16.943],
      [4.946,-1.639,16.941],
      [-3.555,4.716,15.198],
      [-3.555,4.716,15.044],
      [-4.029,4.9,14.776],
      [-5.967,-0.019,14.962],
      [-3.556,4.113,15.399],
      [6.095,0.981,15.15],
      [-6.32,-0.914,14.181],
      [-2.831,1.313,16.889],
    ],
    faces: [
      [5,0,6],
      [6,1,7],
      [7,2,3],
      [3,4,5],
      [3,6,7],
      [6,3,5],
      [4,9,8],
      [8,5,4],
      [3,10,4],
      [9,4,10],
      [1,13,7],
      [12,7,13],
      [11,12,13],
      [13,1,6],
      [6,14,13],
      [11,15,12],
      [7,12,2],
      [16,2,12],
      [17,6,0],
      [6,17,14],
      [2,16,3],
      [10,3,16],
      [17,0,5],
      [5,8,17],
      [16,12,15],
      [18,10,16],
      [16,15,18],
      [9,10,8],
      [17,8,18],
      [18,14,17],
      [10,18,8],
      [11,13,15],
      [14,18,15],
      [14,15,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.034,4.91],[-6.324,-0.904]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.16,0.72],[5.24,7.71,0.58],[8.61,11.08,0.58],[11.98,14.45,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.09,
    sill: true,
    ledge: 4.68,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-77-amsterdam",
  name: "Marnixkade 77",
  description: "De gevel aan de waterzijde is circa 6,25 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track12_Sphere_00022/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
