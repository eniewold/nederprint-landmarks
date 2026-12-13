// Zandstraat 15 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178151",
  origin: [121767.91,487040.42],
  groundHeight: 44.015,
  groundSamplePoints: [[-2.332,-4.688],[-4.569,-3.846],[-0.095,-5.529],[-2.701,-5.67]],
  groundNapM: 1.025,
  parts: [
  {
    vertices: [
      [-6.187,-1.794,-0.55],
      [-6.046,-1.489,-0.55],
      [-6.188,-1.428,-0.55],
      [-3.22,5.06,-0.55],
      [6.73,1.62,-0.55],
      [2.618,-5.106,-0.55],
      [4.735,-1.644,-0.55],
      [-4.561,2.128,-0.55],
      [6.73,1.62,11.447],
      [-3.22,5.06,12.051],
      [-4.561,2.128,16.885],
      [-4.561,2.128,17.317],
      [-3.241,1.459,17.103],
      [-6.187,-1.794,11.055],
      [2.618,-5.106,11.211],
      [-6.046,-1.489,11.551],
      [-6.188,-1.428,11.559],
      [4.735,-1.644,17.102],
    ],
    faces: [
      [7,5,1],
      [5,0,1],
      [1,2,7],
      [6,3,4],
      [5,7,6],
      [3,6,7],
      [3,9,8],
      [8,4,3],
      [9,3,7],
      [7,10,9],
      [11,12,10],
      [13,0,5],
      [5,14,13],
      [13,1,0],
      [1,13,15],
      [15,2,1],
      [2,15,16],
      [16,7,2],
      [10,16,11],
      [7,16,10],
      [6,17,14],
      [14,5,6],
      [4,8,6],
      [17,6,8],
      [15,11,16],
      [15,13,14],
      [14,17,12],
      [11,15,12],
      [15,14,12],
      [10,12,9],
      [8,9,17],
      [12,17,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.331,-1.741],[2.618,-5.107]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,4.3,0.567],[5.38,7.83,0.567],[8.73,11.18,0.567]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.82,
    sill: true,
    ledge: 4.82,
  },
  {
    line: [[2.618,-5.107],[6.729,1.619]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.42,0.597],[4.5,6.41,0.58],[7.31,9.22,0.58],[10.12,12.03,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "zandstraat-15-amsterdam",
  name: "Zandstraat 15 (Amsterdam)",
  description: "Zandstraat 15 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_03208/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005552?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
