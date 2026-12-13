// Kromme Palmstraat 14–18 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176871",
  origin: [120656.55,488387.82],
  groundHeight: 43.485,
  groundSamplePoints: [[4.087,1.625],[3.443,4.387],[4.731,-1.137],[5.11,1.863]],
  groundNapM: 0.495,
  parts: [
  {
    vertices: [
      [-2.762,-5.753,-0.55],
      [-3.802,-0.925,-0.55],
      [-0.34,7.595,-0.55],
      [1.486,6.853,-0.55],
      [4.06,-4.193,-0.55],
      [-1.088,-5.394,-0.55],
      [-3.802,-0.925,2.969],
      [-2.762,-5.753,3.137],
      [-1.088,-5.394,3.136],
      [-0.34,7.595,2.707],
      [1.486,6.853,2.743],
      [4.06,-4.193,3.128],
    ],
    faces: [
      [3,1,2],
      [1,3,4],
      [1,5,0],
      [5,1,4],
      [6,1,0],
      [0,7,6],
      [8,0,5],
      [0,8,7],
      [9,2,1],
      [1,6,9],
      [2,9,3],
      [10,3,9],
      [11,5,4],
      [5,11,8],
      [3,10,4],
      [11,4,10],
      [7,8,6],
      [9,6,10],
      [8,11,6],
      [10,6,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.06,-4.205],[1.485,6.842]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.13,0.551]],
    depth: 0.41,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-3.803,-0.935],[-2.763,-5.765]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.32,0.537]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kromme-palmstraat-1418-amsterdam",
  name: "Kromme Palmstraat 14–18 (Amsterdam)",
  description: "Kromme Palmstraat 14–18 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004052?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
