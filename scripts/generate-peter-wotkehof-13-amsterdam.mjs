// Peter Wotkehof 13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239013",
  origin: [128270.04,485726.99],
  groundHeight: 43.927,
  groundSamplePoints: [[-4.441,-1.16],[-5.149,-1.935]],
  groundNapM: 0.937,
  parts: [
  {
    vertices: [
      [-5.375,1.516,-0.55],
      [-2.01,5.214,-0.55],
      [5.375,-1.522,-0.55],
      [2.005,-5.216,-0.55],
      [0.51,-3.853,-0.55],
      [3.703,0.004,-0.55],
      [-5.375,1.516,12.662],
      [0.51,-3.853,7.019],
      [0.51,-3.853,12.573],
      [3.703,0.004,6.836],
      [3.703,0.004,12.494],
      [2.005,-5.216,6.929],
      [-2.01,5.214,12.58],
      [5.375,-1.522,6.734],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [9,10,7],
      [8,7,10],
      [11,4,3],
      [4,11,7],
      [12,1,0],
      [0,6,12],
      [1,12,9],
      [9,5,1],
      [10,9,12],
      [2,13,3],
      [11,3,13],
      [5,9,13],
      [13,2,5],
      [6,8,10],
      [10,12,6],
      [7,11,13],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.01,5.219],[-5.376,1.521]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,2.63,0.72],[3.82,5.15,0.65],[6.16,7.5,0.65],[8.51,9.85,0.65],[10.86,12.19,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.55,
    sill: false,
    ledge: 2.87,
  },
];

await canalBuilding(survey, facades, {
  slug: "peter-wotkehof-13-amsterdam",
  name: "Peter Wotkehof 13",
  description: "De gevel aan de waterzijde is circa 5,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000005/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
