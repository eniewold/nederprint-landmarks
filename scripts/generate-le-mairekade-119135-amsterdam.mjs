// Le Mairekade 119–135 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012079817",
  origin: [120627.1,489180.21],
  groundHeight: 44.294,
  groundSamplePoints: [[1.404,7.324],[4.581,6.638],[-1.773,8.01],[1.626,8.35]],
  groundNapM: 1.304,
  parts: [
  {
    vertices: [
      [-5.235,7.379,-0.55],
      [7.474,4.636,-0.55],
      [4.723,-8.028,-0.55],
      [-0.771,-6.842,-0.55],
      [-0.475,-5.475,-0.55],
      [-7.687,-3.918,-0.55],
      [5.354,-5.124,-0.55],
      [-7.351,-2.366,-0.55],
      [-7.351,-2.366,10.688],
      [-7.687,-3.918,8.882],
      [-5.235,7.379,13.968],
      [-7.351,-2.366,13.96],
      [-0.475,-5.475,9.249],
      [-0.771,-6.842,7.657],
      [4.723,-8.028,7.936],
      [7.474,4.636,13.959],
      [5.354,-5.124,11.317],
      [5.354,-5.124,13.952],
    ],
    faces: [
      [4,6,2],
      [2,3,4],
      [4,5,7],
      [4,0,1],
      [6,4,1],
      [0,4,7],
      [9,7,5],
      [7,9,8],
      [8,0,7],
      [8,11,10],
      [0,8,10],
      [13,4,3],
      [4,13,12],
      [13,3,2],
      [2,14,13],
      [0,10,15],
      [15,1,0],
      [9,5,4],
      [4,12,9],
      [6,16,14],
      [14,2,6],
      [1,15,16],
      [16,6,1],
      [17,16,15],
      [11,8,16],
      [16,17,11],
      [12,8,9],
      [12,13,14],
      [8,12,16],
      [12,14,16],
      [15,10,17],
      [11,17,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.473,4.632],[-5.235,7.376]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,3.3,0.72],[4.49,6.75,0.65],[7.76,10.01,0.65],[11.02,13.28,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.92,
    sill: false,
    ledge: 3.82,
  },
];

await canalBuilding(survey, facades, {
  slug: "le-mairekade-119135-amsterdam",
  name: "Le Mairekade 119–135",
  description: "De gevel aan de waterzijde is circa 13,0 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_10_02_09_32_34_00174/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
