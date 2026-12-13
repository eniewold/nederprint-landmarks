// Pand 12185673 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012185673",
  origin: [123820.73,486965.68],
  groundHeight: 44.021,
  groundSamplePoints: [[3.872,-3.994],[3.023,-4.841],[4.721,-3.146],[4.614,-4.737]],
  groundNapM: 1.031,
  parts: [
  {
    vertices: [
      [4.617,-1.342,-0.55],
      [1.221,-4.733,-0.55],
      [-4.431,0.967,-0.55],
      [-2.161,3.221,-0.55],
      [-2.948,4.016,-0.55],
      [-1.814,5.142,-0.55],
      [-2.571,2.815,-0.55],
      [2.93,-3.027,-0.55],
      [-2.161,3.221,14.921],
      [-2.571,2.815,15.354],
      [-2.948,4.016,14.969],
      [-1.814,5.142,13.77],
      [4.617,-1.342,13.368],
      [-4.431,0.967,13.002],
      [1.221,-4.733,12.993],
      [2.93,-3.027,15.158],
    ],
    faces: [
      [3,4,5],
      [3,0,7],
      [7,1,2],
      [7,6,3],
      [0,3,5],
      [6,7,2],
      [6,9,8],
      [8,3,6],
      [8,4,3],
      [4,8,10],
      [4,10,11],
      [11,5,4],
      [5,11,12],
      [12,0,5],
      [2,13,6],
      [9,6,13],
      [14,2,1],
      [2,14,13],
      [12,7,0],
      [7,12,15],
      [14,1,7],
      [7,15,14],
      [8,9,15],
      [11,10,8],
      [15,12,8],
      [11,8,12],
      [9,13,15],
      [14,15,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.22,-4.734],[4.616,-1.343]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.76,0.52],[4.84,6.99,0.52],[7.89,10.05,0.52],[10.95,13.1,0.52]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.163,3.22],[-4.433,0.965]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.74,0.72],[4.82,6.95,0.58],[7.85,9.99,0.58],[10.89,13.03,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12185673-amsterdam",
  name: "Pand 12185673 (Amsterdam)",
  description: "Pand 12185673 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-01_07-53-31_00059/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
