// Hoekenes 72 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012123457",
  origin: [115128.92,485251.42],
  groundHeight: 42.583,
  groundSamplePoints: [[1.149,5.003],[0.822,6.001],[-1.11,4.263],[-1.437,5.261]],
  groundNapM: -0.407,
  parts: [
  {
    vertices: [
      [-4.376,-1.078,-0.55],
      [-5.21,1.488,-0.55],
      [3.829,4.448,-0.55],
      [4.669,1.84,-0.55],
      [4.193,1.688,-0.55],
      [5.23,-1.53,-0.55],
      [-3.785,-4.427,-0.55],
      [-4.82,-1.214,-0.55],
      [4.669,1.84,5.571],
      [3.829,4.448,5.551],
      [4.193,1.688,5.572],
      [-5.21,1.488,5.574],
      [-4.376,-1.078,5.594],
      [-3.785,-4.427,5.619],
      [5.23,-1.53,5.597],
      [-4.82,-1.214,5.595],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [0,5,6],
      [6,7,0],
      [1,4,0],
      [5,0,4],
      [2,9,3],
      [8,3,9],
      [8,4,3],
      [4,8,10],
      [11,1,0],
      [0,12,11],
      [1,11,9],
      [9,2,1],
      [14,6,5],
      [6,14,13],
      [7,15,12],
      [12,0,7],
      [4,10,5],
      [14,5,10],
      [15,7,6],
      [6,13,15],
      [9,11,10],
      [10,8,9],
      [13,14,12],
      [12,15,13],
      [12,10,11],
      [10,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.197,1.462],[-3.347,-4.232]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.5,0.72],[3.69,4.9,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.54,
    sill: false,
    ledge: 3.02,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoekenes-72-amsterdam",
  name: "Hoekenes 72",
  description: "De gevel aan de waterzijde is circa 5,99 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000295/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
