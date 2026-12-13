// Leidsekruisstraat 23 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172326",
  origin: [120788.83,486287.09],
  groundHeight: 44.234,
  groundSamplePoints: [[4.423,-4.999],[3.581,-5.745],[5.265,-4.252],[5.12,-5.784]],
  groundNapM: 1.244,
  parts: [
  {
    vertices: [
      [-5.147,2.398,-0.55],
      [-1.923,5.549,-0.55],
      [5.213,-2.502,-0.55],
      [1.843,-5.489,-0.55],
      [-4.005,1.11,-0.55],
      [-0.8,4.282,-0.55],
      [-5.147,2.398,11.764],
      [-4.005,1.11,14.023],
      [1.843,-5.489,13.873],
      [-1.923,5.549,11.699],
      [-0.8,4.282,13.923],
      [5.213,-2.502,13.769],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,9],
      [9,1,0],
      [1,9,5],
      [10,5,9],
      [11,3,2],
      [3,11,8],
      [5,10,11],
      [11,2,5],
      [6,7,10],
      [10,9,6],
      [7,8,11],
      [11,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.924,5.556],[-5.147,2.404]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.59,3.97,0.72],[5.16,7.96,0.65],[8.71,11.51,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.36,
    sill: false,
    ledge: 4.43,
  },
  {
    line: [[1.843,-5.482],[5.212,-2.495]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.26,0.72],[4.45,6.66,0.65],[7.67,9.89,0.65],[10.9,13.12,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsekruisstraat-23-amsterdam",
  name: "Leidsekruisstraat 23 (Amsterdam)",
  description: "Leidsekruisstraat 23 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01559/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004155?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
