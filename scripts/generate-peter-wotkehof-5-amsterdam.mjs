// Peter Wotkehof 5 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239009",
  origin: [128249.92,485704.88],
  groundHeight: 43.215,
  groundSamplePoints: [[-4.376,-1.088],[0.67,4.461]],
  groundNapM: 0.225,
  parts: [
  {
    vertices: [
      [5.323,-1.595,-0.55],
      [2.095,-5.147,-0.55],
      [-5.321,1.592,-0.55],
      [-2.091,5.142,-0.55],
      [2.999,0.517,-0.55],
      [1.047,-4.194,-0.55],
      [-2.091,5.142,10.332],
      [-5.321,1.592,10.377],
      [2.999,0.517,10.238],
      [2.999,0.517,7.627],
      [1.047,-4.194,7.609],
      [1.047,-4.194,10.259],
      [2.095,-5.147,7.641],
      [5.323,-1.595,7.698],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [5,2,4],
      [0,5,4],
      [6,3,2],
      [2,7,6],
      [3,6,9],
      [9,4,3],
      [8,9,6],
      [10,2,5],
      [10,11,7],
      [2,10,7],
      [9,8,10],
      [11,10,8],
      [10,5,1],
      [1,12,10],
      [0,13,12],
      [12,1,0],
      [4,9,0],
      [13,0,9],
      [6,7,8],
      [11,8,7],
      [10,12,13],
      [13,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.091,5.146],[-5.322,1.596]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.5,0.72],[4.69,6.81,0.65],[7.82,9.94,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.3,
    sill: false,
    ledge: 3.74,
  },
];

await canalBuilding(survey, facades, {
  slug: "peter-wotkehof-5-amsterdam",
  name: "Peter Wotkehof 5",
  description: "De gevel aan de waterzijde is circa 4,8 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000008/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
