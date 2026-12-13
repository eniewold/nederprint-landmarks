// Pand 12173940 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173940",
  origin: [120617.93,487335.69],
  groundHeight: 43.82,
  groundSamplePoints: [[-2.72,-1.115],[-3.126,-0.126],[-2.315,-2.104],[-3.692,-1.514]],
  groundNapM: 0.83,
  parts: [
  {
    vertices: [
      [2.277,-1.361,-0.55],
      [-0.659,-2.566,-0.55],
      [-2.282,1.389,-0.55],
      [0.654,2.593,-0.55],
      [-0.974,1.926,-0.55],
      [0.274,-2.183,-0.55],
      [0.654,2.593,2.693],
      [-0.974,1.926,5.408],
      [-2.282,1.389,3.294],
      [-0.659,-2.566,3.63],
      [2.277,-1.361,2.501],
      [0.274,-2.183,5.136],
      [0.274,-2.183,5.843],
      [-0.062,-0.579,5.455],
    ],
    faces: [
      [5,2,4],
      [4,3,0],
      [2,5,1],
      [4,0,5],
      [4,7,6],
      [6,3,4],
      [8,2,1],
      [1,9,8],
      [3,6,10],
      [10,0,3],
      [2,8,4],
      [7,4,8],
      [9,1,5],
      [5,11,9],
      [11,12,13],
      [10,5,0],
      [11,10,12],
      [5,10,11],
      [8,13,7],
      [13,8,9],
      [13,9,11],
      [6,7,13],
      [12,10,13],
      [6,13,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.283,1.375],[-0.66,-2.58]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.47,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.652,2.579],[-2.283,1.375]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.22,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.275,-1.376],[0.652,2.579]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.69,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173940-amsterdam",
  name: "Pand 12173940 (Amsterdam)",
  description: "Pand 12173940 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
