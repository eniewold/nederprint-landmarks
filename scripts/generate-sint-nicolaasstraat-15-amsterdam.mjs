// Sint Nicolaasstraat 15 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179277",
  origin: [121364.29,487563.24],
  groundHeight: 44.232,
  groundSamplePoints: [[0.018,5.527],[0.955,5.516],[-0.918,5.538],[0.031,6.577]],
  groundNapM: 1.242,
  parts: [
  {
    vertices: [
      [-1.869,4.078,-0.55],
      [-1.681,4.081,-0.55],
      [-1.68,4.185,-0.55],
      [1.811,4.166,-0.55],
      [1.875,4.141,-0.55],
      [1.921,-3.896,-0.55],
      [-1.819,-4.52,-0.55],
      [0.086,4.175,-0.55],
      [0.109,-4.199,-0.55],
      [1.875,4.141,8.66],
      [1.811,4.166,8.751],
      [0.086,4.175,11.165],
      [1.921,-3.896,8.605],
      [-1.869,4.078,8.304],
      [-1.819,-4.52,8.321],
      [0.109,-4.199,11.144],
      [-1.681,4.081,8.579],
      [-1.68,4.185,8.581],
    ],
    faces: [
      [7,3,4],
      [7,5,8],
      [1,6,0],
      [1,2,7],
      [5,7,4],
      [6,1,8],
      [1,7,8],
      [3,10,9],
      [9,4,3],
      [7,11,10],
      [10,3,7],
      [4,9,12],
      [12,5,4],
      [13,0,6],
      [6,14,13],
      [14,6,8],
      [8,15,14],
      [12,8,5],
      [8,12,15],
      [0,13,1],
      [16,1,13],
      [16,2,1],
      [2,16,17],
      [2,17,7],
      [11,7,17],
      [9,10,12],
      [15,12,11],
      [10,11,12],
      [11,17,16],
      [16,13,14],
      [16,15,11],
      [15,16,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.875,4.155],[-1.87,4.199]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.32,0.72],[4.4,6.11,0.58],[7.01,8.71,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.35,
    sill: true,
    ledge: 3.84,
  },
  {
    line: [[-1.82,-4.507],[1.921,-3.883]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.34,0.72],[4.42,6.14,0.58],[7.04,8.76,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "sint-nicolaasstraat-15-amsterdam",
  name: "Sint Nicolaasstraat 15 (Amsterdam)",
  description: "Sint Nicolaasstraat 15 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/04/21/TMX7316010203-001659/pano_0000_000411/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005017?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
