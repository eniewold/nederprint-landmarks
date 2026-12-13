// Pand 12175778 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175778",
  origin: [121105.32,488565.41],
  groundHeight: 44.726,
  groundSamplePoints: [[3.185,-0.264],[3.135,-0.859],[3.235,0.33],[4.232,-0.352]],
  groundNapM: 1.736,
  parts: [
  {
    vertices: [
      [-1.95,-1.038,-0.55],
      [-1.75,1.34,-0.55],
      [1.938,1.03,-0.55],
      [1.736,-1.349,-0.55],
      [-0.802,-1.135,-0.55],
      [-0.716,1.253,-0.55],
      [-1.95,-1.038,2.158],
      [-0.802,-1.135,2.756],
      [1.736,-1.349,2.462],
      [-1.75,1.34,2.23],
      [-0.716,1.253,2.769],
      [1.938,1.03,2.462],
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
      [6,1,0],
      [1,6,9],
      [1,9,5],
      [10,5,9],
      [2,11,8],
      [8,3,2],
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
    line: [[1.74,-1.34],[1.94,1.038]],
    margin: 0.39,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.84,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.94,1.038],[-1.747,1.349]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.84,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175778-amsterdam",
  name: "Pand 12175778 (Amsterdam)",
  description: "Pand 12175778 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
