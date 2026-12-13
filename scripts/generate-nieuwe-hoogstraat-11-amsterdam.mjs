// Nieuwe Hoogstraat 11 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182330",
  origin: [121791.56,487112.41],
  groundHeight: 44.198,
  groundSamplePoints: [[3.344,7.748],[4.826,7.108],[1.861,8.388],[3.76,8.712]],
  groundNapM: 1.208,
  parts: [
  {
    vertices: [
      [0.151,-7.796,-0.55],
      [-5.78,-5.236,-0.55],
      [-0.157,7.79,-0.55],
      [5.774,5.229,-0.55],
      [5.774,5.229,14.957],
      [-0.157,7.79,14.962],
      [-5.78,-5.236,14.938],
      [0.151,-7.796,14.934],
      [-1.228,1.424,15.685],
      [-1.228,1.424,14.951],
      [1.201,-0.025,14.948],
      [1.201,-0.025,15.631],
      [1.927,1.378,14.95],
      [1.927,1.378,15.68],
      [-0.782,2.645,14.953],
      [-0.782,2.645,15.728],
    ],
    faces: [
      [1,3,0],
      [3,1,2],
      [2,5,4],
      [4,3,2],
      [6,2,1],
      [2,6,5],
      [3,4,7],
      [7,0,3],
      [7,1,0],
      [1,7,6],
      [11,9,10],
      [9,11,8],
      [12,13,11],
      [11,10,12],
      [14,15,13],
      [13,12,14],
      [8,14,9],
      [14,8,15],
      [10,9,6],
      [6,9,5],
      [10,6,7],
      [14,5,9],
      [10,7,4],
      [5,14,12],
      [12,10,4],
      [4,5,12],
      [11,13,8],
      [15,8,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.781,-5.236],[0.15,-7.797]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.82,0.663],[4.01,5.81,0.65],[6.82,8.63,0.65],[9.64,11.44,0.65],[12.45,14.26,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 14.9,
    sill: false,
    ledge: 3.34,
  },
  {
    line: [[5.774,5.228],[-0.157,7.789]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.82,0.663],[4.01,5.82,0.65],[6.83,8.64,0.65],[9.65,11.46,0.65],[12.47,14.28,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-hoogstraat-11-amsterdam",
  name: "Nieuwe Hoogstraat 11 (Amsterdam)",
  description: "Nieuwe Hoogstraat 11 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_03153/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003908?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
