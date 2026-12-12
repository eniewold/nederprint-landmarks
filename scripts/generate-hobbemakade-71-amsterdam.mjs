// Hobbemakade 71 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012153842",
  origin: [120866.9,485188.25],
  groundHeight: 44.217,
  groundSamplePoints: [[6.946,1.42],[6.913,0.034],[6.978,2.807],[7.995,1.396]],
  groundNapM: 1.227,
  parts: [
  {
    vertices: [
      [-5.41,-4.104,-0.55],
      [-5.49,-3.871,-0.55],
      [-6.083,-1.819,-0.55],
      [-5.162,-1.553,-0.55],
      [-5.986,1.09,-0.55],
      [5.66,4.209,-0.55],
      [5.53,-1.336,-0.55],
      [-5.49,-3.871,14.721],
      [-5.41,-4.104,14.722],
      [-5.986,1.09,14.729],
      [-5.162,-1.553,14.742],
      [5.53,-1.336,15.062],
      [5.66,4.209,15.092],
      [-6.083,-1.819,14.713],
    ],
    faces: [
      [3,1,2],
      [6,4,5],
      [3,6,0],
      [1,3,0],
      [4,6,3],
      [7,1,0],
      [0,8,7],
      [9,4,3],
      [3,10,9],
      [5,12,11],
      [11,6,5],
      [4,9,5],
      [12,5,9],
      [2,13,3],
      [10,3,13],
      [13,2,1],
      [1,7,13],
      [8,0,6],
      [6,11,8],
      [13,7,10],
      [12,9,11],
      [8,11,10],
      [8,10,7],
      [10,11,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.531,-1.321],[5.661,4.225]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,3.86,0.72],[4.94,7.4,0.58],[8.3,10.75,0.58],[11.65,14.1,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.02,
    sill: true,
    ledge: 4.66,
  },
];

await canalBuilding(survey, facades, {
  slug: "hobbemakade-71-amsterdam",
  name: "Hobbemakade 71",
  description: "De gevel aan de waterzijde is circa 5,55 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-30_09-27-21_00786/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
