// Peter Wotkehof 7 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239010",
  origin: [128253.15,485708.43],
  groundHeight: 43.211,
  groundSamplePoints: [[-4.376,-1.087],[0.67,4.463]],
  groundNapM: 0.221,
  parts: [
  {
    vertices: [
      [5.321,-1.591,-0.55],
      [2.093,-5.145,-0.55],
      [-5.321,1.592,-0.55],
      [-2.09,5.142,-0.55],
      [3.624,-0.05,-0.55],
      [0.606,-3.794,-0.55],
      [0.606,-3.794,13.238],
      [0.606,-3.794,7.431],
      [3.624,-0.05,7.595],
      [3.624,-0.05,13.269],
      [5.321,-1.591,7.759],
      [-5.321,1.592,13.323],
      [-2.09,5.142,13.351],
      [2.093,-5.145,7.575],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [8,9,6],
      [6,7,8],
      [4,8,0],
      [10,0,8],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [11,3,2],
      [3,11,12],
      [3,12,8],
      [8,4,3],
      [9,8,12],
      [7,5,1],
      [1,13,7],
      [0,10,13],
      [13,1,0],
      [11,6,9],
      [9,12,11],
      [8,7,10],
      [13,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.091,5.147],[-5.321,1.596]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,2.77,0.72],[3.96,5.45,0.65],[6.46,7.94,0.65],[8.95,10.43,0.65],[11.44,12.93,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.29,
    sill: false,
    ledge: 3.01,
  },
];

await canalBuilding(survey, facades, {
  slug: "peter-wotkehof-7-amsterdam",
  name: "Peter Wotkehof 7",
  description: "De gevel aan de waterzijde is circa 4,8 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000542/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
