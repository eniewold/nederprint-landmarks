// Peter Wotkehof 15 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239014",
  origin: [128273.37,485730.61],
  groundHeight: 43.28,
  groundSamplePoints: [[-4.404,-1.082],[0.62,4.468]],
  groundNapM: 0.29,
  parts: [
  {
    vertices: [
      [5.367,-1.499,-0.55],
      [2.045,-5.142,-0.55],
      [-5.34,1.594,-0.55],
      [-2.149,5.097,-0.55],
      [3.662,-0.003,-0.55],
      [0.267,-3.52,-0.55],
      [0.267,-3.52,10.535],
      [0.267,-3.52,7.327],
      [3.662,-0.003,7.37],
      [3.662,-0.003,10.613],
      [-2.149,5.097,10.546],
      [-5.34,1.594,10.54],
      [2.045,-5.142,7.446],
      [5.367,-1.499,7.482],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [8,9,7],
      [6,7,9],
      [3,10,8],
      [8,4,3],
      [9,8,10],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [10,3,2],
      [2,11,10],
      [7,5,1],
      [1,12,7],
      [0,13,12],
      [12,1,0],
      [4,8,0],
      [13,0,8],
      [6,9,10],
      [10,11,6],
      [7,12,8],
      [13,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.15,5.102],[-5.34,1.599]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.57,0.72],[4.76,6.94,0.65],[7.95,10.14,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.5,
    sill: false,
    ledge: 3.81,
  },
];

await canalBuilding(survey, facades, {
  slug: "peter-wotkehof-15-amsterdam",
  name: "Peter Wotkehof 15",
  description: "De gevel aan de waterzijde is circa 4,74 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000545/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
