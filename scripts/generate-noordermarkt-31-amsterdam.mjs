// Noordermarkt 31 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177297",
  origin: [120872.57,488086.29],
  groundHeight: 43.513,
  groundSamplePoints: [[-6.198,-1.796],[-5.829,-3.068],[-6.567,-0.524],[-7.206,-2.089]],
  groundNapM: 0.523,
  parts: [
  {
    vertices: [
      [-4.163,-3.951,-0.55],
      [-5.639,1.136,-0.55],
      [4.228,3.976,-0.55],
      [4.445,3.126,-0.55],
      [5.51,-0.714,-0.55],
      [5.639,-1.107,-0.55],
      [-5.43,0.415,-0.55],
      [-3.305,1.808,-0.55],
      [-5.43,0.415,12.087],
      [-4.163,-3.951,12.111],
      [-3.305,1.808,9.748],
      [-5.639,1.136,9.841],
      [4.228,3.976,12.293],
      [-3.305,1.808,12.133],
      [4.445,3.126,12.297],
      [5.639,-1.107,12.319],
      [5.51,-0.714,12.317],
      [-2.539,1.185,12.149],
    ],
    faces: [
      [4,5,0],
      [7,6,1],
      [3,7,2],
      [7,4,0],
      [7,0,6],
      [4,7,3],
      [8,6,0],
      [0,9,8],
      [1,11,10],
      [10,7,1],
      [10,13,12],
      [2,7,10],
      [10,12,2],
      [2,12,3],
      [14,3,12],
      [9,0,5],
      [5,15,9],
      [4,16,5],
      [15,5,16],
      [11,1,6],
      [6,8,11],
      [3,14,4],
      [16,4,14],
      [13,10,17],
      [11,8,10],
      [17,10,8],
      [14,12,17],
      [9,15,17],
      [17,8,9],
      [13,17,12],
      [16,17,15],
      [14,17,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.639,-1.12],[4.228,3.963]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.29,0.572],[4.37,6.19,0.572],[7.09,8.9,0.572],[9.8,11.61,0.572]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.25,
    sill: true,
    ledge: 3.81,
  },
  {
    line: [[-5.639,1.124],[-4.163,-3.964]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.37,0.574],[5.45,7.98,0.574],[8.88,11.41,0.574]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "noordermarkt-31-amsterdam",
  name: "Noordermarkt 31 (Amsterdam)",
  description: "Noordermarkt 31 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/06/22/TMX7316010203-002619/pano_0037_000086/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003891?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
