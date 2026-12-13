// Gasthuismolensteeg 13 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177358",
  origin: [120968.88,487263.23],
  groundHeight: 44.57,
  groundSamplePoints: [[0.409,3.654],[1.403,3.55],[-0.584,3.758],[0.519,4.698]],
  groundNapM: 1.58,
  parts: [
  {
    vertices: [
      [-1.719,2.535,-0.55],
      [2.257,2.117,-0.55],
      [1.705,-2.538,-0.55],
      [-2.263,-2.068,-0.55],
      [-1.937,0.691,-0.55],
      [2.045,0.329,-0.55],
      [-1.719,2.535,12.07],
      [-1.937,0.691,13.246],
      [-1.937,0.691,14.124],
      [2.045,0.329,13.111],
      [2.045,0.329,14.006],
      [-2.263,-2.068,13.264],
      [2.257,2.117,12.013],
      [1.705,-2.538,13.129],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [7,8,6],
      [6,4,7],
      [10,7,9],
      [7,10,8],
      [7,4,3],
      [3,11,7],
      [0,6,12],
      [12,1,0],
      [1,12,5],
      [9,5,12],
      [10,9,12],
      [13,3,2],
      [3,13,11],
      [5,9,2],
      [13,2,9],
      [6,8,10],
      [10,12,6],
      [7,11,13],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.256,2.103],[-1.719,2.52]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.4,0.72],[4.48,6.37,0.58],[7.27,9.16,0.58],[10.06,11.95,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.59,
    sill: true,
    ledge: 3.92,
  },
];

await canalBuilding(survey, facades, {
  slug: "gasthuismolensteeg-13-amsterdam",
  name: "Gasthuismolensteeg 13 (Amsterdam)",
  description: "Gasthuismolensteeg 13 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/12/15/TMX7316010203-002865/pano_0017_000046/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003680?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
