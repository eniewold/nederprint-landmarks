// Nieuwe Leliestraat 170 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168024",
  origin: [120348.66,487562.34],
  groundHeight: 43.461,
  groundSamplePoints: [[-2.604,7.44],[-1.425,7.852],[-3.783,7.027],[-2.951,8.431]],
  groundNapM: 0.471,
  parts: [
  {
    vertices: [
      [4.527,-5.353,-0.55],
      [-0.195,-7.006,-0.55],
      [-4.512,5.33,-0.55],
      [0.203,6.982,-0.55],
      [-0.847,-5.145,-0.55],
      [-3.998,3.861,-0.55],
      [0.733,5.47,-0.55],
      [3.939,-3.675,-0.55],
      [0.733,5.47,14.131],
      [0.203,6.982,11.463],
      [-4.512,5.33,11.505],
      [-3.998,3.861,14.1],
      [-0.195,-7.006,10.641],
      [4.527,-5.353,10.775],
      [-0.847,-5.145,14.115],
      [-0.847,-5.145,13.675],
      [3.939,-3.675,13.51],
      [3.939,-3.675,14.146],
    ],
    faces: [
      [5,2,3],
      [1,7,0],
      [7,1,4],
      [6,5,3],
      [7,4,6],
      [5,6,4],
      [3,9,6],
      [8,6,9],
      [10,2,5],
      [5,11,10],
      [2,10,9],
      [9,3,2],
      [12,1,0],
      [0,13,12],
      [17,15,16],
      [15,17,14],
      [6,8,16],
      [16,7,6],
      [17,16,8],
      [15,5,4],
      [15,14,11],
      [5,15,11],
      [12,4,1],
      [4,12,15],
      [7,16,13],
      [13,0,7],
      [11,8,9],
      [9,10,11],
      [17,8,14],
      [11,14,8],
      [12,16,15],
      [16,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.199,-6.996],[4.523,-5.343]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.18,0.544],[5.26,7.59,0.544],[8.49,10.82,0.544]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.46,
    sill: true,
    ledge: 4.7,
  },
  {
    line: [[0.2,6.991],[-4.516,5.34]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.31,0.543],[4.39,6.21,0.543],[7.11,8.93,0.543],[9.83,11.66,0.543]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-leliestraat-170-amsterdam",
  name: "Nieuwe Leliestraat 170 (Amsterdam)",
  description: "Nieuwe Leliestraat 170 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00111/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003912?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
