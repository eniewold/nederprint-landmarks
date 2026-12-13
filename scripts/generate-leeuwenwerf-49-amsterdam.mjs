// Leeuwenwerf 49 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170392",
  origin: [123257.01,487346.59],
  groundHeight: 44.087,
  groundSamplePoints: [[-3.939,3.869],[-1.995,5.834],[-5.885,1.904],[-4.686,4.607]],
  groundNapM: 1.097,
  parts: [
  {
    vertices: [
      [6.788,0.914,-0.55],
      [-0.843,-6.813,-0.55],
      [-6.536,-1.19,-0.55],
      [-6.606,-1.26,-0.55],
      [-6.869,-1.0,-0.55],
      [0.91,6.859,-0.55],
      [3.308,4.492,-0.55],
      [3.238,4.421,-0.55],
      [3.238,4.421,14.277],
      [3.308,4.492,14.278],
      [6.788,0.914,14.252],
      [-6.606,-1.26,14.282],
      [-6.536,-1.19,14.282],
      [-6.869,-1.0,14.283],
      [0.91,6.859,14.294],
      [-0.843,-6.813,14.242],
    ],
    faces: [
      [7,1,2],
      [2,3,4],
      [7,5,6],
      [1,7,0],
      [5,2,4],
      [5,7,2],
      [6,9,8],
      [8,7,6],
      [7,8,10],
      [10,0,7],
      [2,12,11],
      [11,3,2],
      [11,4,3],
      [4,11,13],
      [5,14,9],
      [9,6,5],
      [13,5,4],
      [5,13,14],
      [15,2,1],
      [2,15,12],
      [0,10,15],
      [15,1,0],
      [13,11,12],
      [9,14,8],
      [15,10,8],
      [13,12,14],
      [12,15,8],
      [12,8,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.91,6.849],[-6.87,-1.011]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.68,0.631],[3.87,5.55,0.631],[6.56,8.23,0.631],[9.24,10.92,0.631],[11.93,13.6,0.631]],
    depth: 0.41,
    arch: 0,
    crown: 14.24,
    sill: false,
    ledge: 3.2,
  },
  {
    line: [[6.788,0.904],[0.91,6.849]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.68,0.623],[3.87,5.54,0.623],[6.55,8.22,0.623],[9.23,10.9,0.623],[11.91,13.58,0.623]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-6.87,-1.011],[-0.843,-6.823]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.68,0.624],[3.87,5.54,0.624],[6.55,8.21,0.624],[9.22,10.89,0.624],[11.9,13.57,0.624]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "leeuwenwerf-49-amsterdam",
  name: "Leeuwenwerf 49 (Amsterdam)",
  description: "Leeuwenwerf 49 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/03/18/TMX7316010203-002048/pano_0000_000590/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005358?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
