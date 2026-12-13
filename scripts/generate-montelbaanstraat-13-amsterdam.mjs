// Montelbaanstraat 13 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182149",
  origin: [122079.45,487281.65],
  groundHeight: 44.497,
  groundSamplePoints: [[-4.586,4.051],[-3.489,5.301],[-5.683,2.801],[-5.375,4.743]],
  groundNapM: 1.507,
  parts: [
  {
    vertices: [
      [-5.766,0.66,-0.55],
      [-1.378,5.661,-0.55],
      [5.746,-0.699,-0.55],
      [1.402,-5.652,-0.55],
      [3.716,1.114,-0.55],
      [-0.813,-3.701,-0.55],
      [-3.17,-1.626,-0.55],
      [1.182,3.376,-0.55],
      [-5.766,0.66,13.203],
      [-3.17,-1.626,18.016],
      [-0.813,-3.701,12.71],
      [-0.813,-3.701,15.612],
      [-1.378,5.661,13.193],
      [1.182,3.376,17.968],
      [1.402,-5.652,12.599],
      [5.746,-0.699,12.614],
      [3.716,1.114,12.717],
      [3.716,1.114,15.368],
    ],
    faces: [
      [7,0,1],
      [5,4,3],
      [4,2,3],
      [0,7,6],
      [4,5,7],
      [6,7,5],
      [8,0,6],
      [6,9,8],
      [10,6,5],
      [10,11,9],
      [6,10,9],
      [12,1,0],
      [0,8,12],
      [1,12,7],
      [13,7,12],
      [14,5,3],
      [5,14,10],
      [2,15,14],
      [14,3,2],
      [16,17,10],
      [11,10,17],
      [7,13,16],
      [16,4,7],
      [17,16,13],
      [4,16,15],
      [15,2,4],
      [13,12,8],
      [8,9,13],
      [9,11,13],
      [17,13,11],
      [10,14,16],
      [15,16,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.377,5.661],[-5.765,0.66]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,3.29,0.512],[4.48,6.73,0.512],[7.74,9.99,0.512],[11.0,13.25,0.512]],
    depth: 0.41,
    arch: 0,
    crown: 13.89,
    sill: false,
    ledge: 3.81,
  },
  {
    line: [[1.403,-5.651],[5.747,-0.698]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.96,0.506],[4.15,6.08,0.506],[7.09,9.01,0.506],[10.02,11.94,0.506]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "montelbaanstraat-13-amsterdam",
  name: "Montelbaanstraat 13 (Amsterdam)",
  description: "Montelbaanstraat 13 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_02016/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003810?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
