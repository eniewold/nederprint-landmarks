// John Fernhouthof 38 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246398",
  origin: [128467.02,485642.78],
  groundHeight: 43.843,
  groundSamplePoints: [[-4.252,-4.846],[-5.323,-3.906],[-3.182,-5.787],[-4.945,-5.635]],
  groundNapM: 0.853,
  parts: [
  {
    vertices: [
      [-1.219,-5.717,-0.55],
      [-5.502,-1.955,-0.55],
      [1.23,5.709,-0.55],
      [5.512,1.949,-0.55],
      [1.257,-2.897,-0.55],
      [-3.203,0.662,-0.55],
      [5.512,1.949,9.675],
      [1.23,5.709,9.683],
      [1.257,-2.897,9.691],
      [1.257,-2.897,6.554],
      [-3.203,0.662,6.523],
      [-3.203,0.662,9.699],
      [-5.502,-1.955,6.66],
      [-1.219,-5.717,6.702],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [5,2,4],
      [0,5,4],
      [2,7,6],
      [6,3,2],
      [3,6,9],
      [9,4,3],
      [8,9,6],
      [10,2,5],
      [10,11,7],
      [2,10,7],
      [11,10,9],
      [9,8,11],
      [10,5,1],
      [1,12,10],
      [12,1,0],
      [0,13,12],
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
    line: [[-5.502,-1.951],[-1.22,-5.713]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.03,0.72],[4.22,5.98,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.62,
    sill: false,
    ledge: 3.55,
  },
];

await canalBuilding(survey, facades, {
  slug: "john-fernhouthof-38-amsterdam",
  name: "John Fernhouthof 38",
  description: "De gevel aan de waterzijde is circa 5,7 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000570/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
