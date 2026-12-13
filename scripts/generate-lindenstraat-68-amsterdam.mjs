// Lindenstraat 68 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173710",
  origin: [120718.64,488077.61],
  groundHeight: 43.688,
  groundSamplePoints: [[2.119,-7.189],[3.27,-6.849],[0.968,-7.528],[2.416,-8.196]],
  groundNapM: 0.698,
  parts: [
  {
    vertices: [
      [-4.043,5.236,-0.55],
      [0.56,6.595,-0.55],
      [4.04,-5.203,-0.55],
      [-0.565,-6.561,-0.55],
      [0.268,6.508,-0.55],
      [0.739,5.991,-0.55],
      [0.56,6.595,8.781],
      [0.268,6.508,8.796],
      [0.446,5.927,11.535],
      [0.446,5.927,8.73],
      [0.268,6.508,11.535],
      [-4.043,5.236,11.558],
      [0.739,5.991,11.534],
      [0.739,5.991,8.713],
      [-0.565,-6.561,11.568],
      [4.04,-5.203,11.544],
    ],
    faces: [
      [4,1,5],
      [5,2,3],
      [5,0,4],
      [0,5,3],
      [4,7,6],
      [6,1,4],
      [7,10,8],
      [8,9,7],
      [0,11,7],
      [7,4,0],
      [10,7,11],
      [9,8,12],
      [12,13,9],
      [1,6,13],
      [13,5,1],
      [11,0,3],
      [3,14,11],
      [15,3,2],
      [3,15,14],
      [13,12,15],
      [2,5,13],
      [13,15,2],
      [7,9,6],
      [13,6,9],
      [11,14,8],
      [8,10,11],
      [15,12,8],
      [15,8,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.565,-6.573],[4.039,-5.215]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.69,0.52],[3.88,5.54,0.52],[6.55,8.2,0.52],[9.21,10.87,0.52]],
    depth: 0.41,
    arch: 0,
    crown: 11.51,
    sill: false,
    ledge: 3.21,
  },
  {
    line: [[0.56,6.583],[-4.044,5.225]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.69,0.52],[3.88,5.53,0.52],[6.54,8.2,0.52],[9.21,10.86,0.52]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindenstraat-68-amsterdam",
  name: "Lindenstraat 68 (Amsterdam)",
  description: "Lindenstraat 68 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00079/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004185?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
