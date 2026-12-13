// Sint Nicolaasstraat 19 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179280",
  origin: [121356.86,487559.45],
  groundHeight: 44.152,
  groundSamplePoints: [[-0.246,8.763],[0.726,8.909],[-1.219,8.616],[-0.402,9.801]],
  groundNapM: 1.162,
  parts: [
  {
    vertices: [
      [1.987,-7.059,-0.55],
      [-1.903,-7.709,-0.55],
      [-1.989,7.121,-0.55],
      [-1.92,7.105,-0.55],
      [-1.558,7.162,-0.55],
      [1.612,7.61,-0.55],
      [1.901,7.705,-0.55],
      [-1.151,-7.583,-0.55],
      [-1.987,6.78,-0.55],
      [1.612,7.61,4.272],
      [-1.558,7.162,4.333],
      [-1.92,7.105,4.34],
      [-1.792,6.804,10.813],
      [-1.792,6.804,4.333],
      [-1.987,6.78,4.337],
      [-1.987,6.78,11.106],
      [1.987,-7.059,4.079],
      [1.901,7.705,4.267],
      [-1.151,-7.583,4.138],
      [-1.989,7.121,4.341],
      [-1.903,-7.709,11.68],
      [-1.151,-7.583,10.547],
    ],
    faces: [
      [7,1,8],
      [8,2,3],
      [8,4,5],
      [5,6,0],
      [0,7,8],
      [4,8,3],
      [5,0,8],
      [4,10,9],
      [9,5,4],
      [3,11,10],
      [10,4,3],
      [14,15,12],
      [12,13,14],
      [6,17,16],
      [16,0,6],
      [5,9,17],
      [17,6,5],
      [16,7,0],
      [7,16,18],
      [2,19,11],
      [11,3,2],
      [14,2,8],
      [2,14,19],
      [14,8,1],
      [14,20,15],
      [20,14,1],
      [13,12,21],
      [21,18,13],
      [18,1,7],
      [18,21,20],
      [1,18,20],
      [19,14,11],
      [9,10,13],
      [16,17,9],
      [13,18,16],
      [13,11,14],
      [13,16,9],
      [11,13,10],
      [12,15,21],
      [20,21,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.899,7.72],[-1.99,7.135]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.6,0.72]],
    depth: 0.41,
    arch: 0,
    crown: 4.24,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "sint-nicolaasstraat-19-amsterdam",
  name: "Sint Nicolaasstraat 19 (Amsterdam)",
  description: "Sint Nicolaasstraat 19 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/04/21/TMX7316010203-001659/pano_0000_000410/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005017?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
