// Pand 12180447 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180447",
  origin: [122367.71,486068.81],
  groundHeight: 44.249,
  groundSamplePoints: [[-3.813,-1.287],[-3.074,-3.518],[-4.552,0.944],[-4.81,-1.617]],
  groundNapM: 1.259,
  parts: [
  {
    vertices: [
      [-3.961,3.445,-0.55],
      [-3.678,3.552,-0.55],
      [-3.729,3.702,-0.55],
      [1.026,5.344,-0.55],
      [4.003,-3.631,-0.55],
      [-1.057,-5.32,-0.55],
      [4.003,-3.631,3.199],
      [1.026,5.344,2.578],
      [-3.729,3.702,2.659],
      [-3.678,3.552,2.67],
      [-3.961,3.445,2.675],
      [-1.057,-5.32,3.282],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [3,7,4],
      [6,4,7],
      [2,8,7],
      [7,3,2],
      [8,2,1],
      [1,9,8],
      [10,0,5],
      [5,11,10],
      [6,5,4],
      [5,6,11],
      [0,10,9],
      [9,1,0],
      [7,8,9],
      [11,6,9],
      [9,10,11],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.01,3.6],[-1.053,-5.324]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.08,0.669]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[4.006,-3.634],[1.03,5.34]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.01,0.671]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.053,-5.324],[4.006,-3.634]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.52,0.578]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.03,5.34],[-4.01,3.6]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,1.95,0.578]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180447-amsterdam",
  name: "Pand 12180447 (Amsterdam)",
  description: "Pand 12180447 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_03256/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
