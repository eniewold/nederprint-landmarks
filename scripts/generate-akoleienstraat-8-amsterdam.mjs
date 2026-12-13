// Akoleienstraat 8 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174734",
  origin: [120333.25,487369.52],
  groundHeight: 43.405,
  groundSamplePoints: [[4.145,1.552],[4.856,-0.37],[3.435,3.475],[5.13,1.916]],
  groundNapM: 0.415,
  parts: [
  {
    vertices: [
      [-4.222,2.896,-0.55],
      [1.459,4.917,-0.55],
      [4.302,-2.774,-0.55],
      [-1.554,-4.974,-0.55],
      [1.619,-3.782,-0.55],
      [0.168,-4.327,-0.55],
      [-2.274,-2.853,-0.55],
      [-1.247,3.954,-0.55],
      [-1.157,-2.125,13.647],
      [-1.157,-2.125,14.169],
      [0.101,-4.174,14.376],
      [4.302,-2.774,12.337],
      [1.459,4.917,12.355],
      [-2.274,-2.853,14.186],
      [-2.274,-2.853,11.596],
      [-1.554,-4.974,14.38],
      [-1.247,3.954,16.866],
      [0.168,-4.327,14.391],
      [1.619,-3.782,16.836],
      [-4.222,2.896,11.887],
    ],
    faces: [
      [5,3,6],
      [6,0,7],
      [4,1,2],
      [4,5,6],
      [1,4,7],
      [7,4,6],
      [9,10,8],
      [1,12,11],
      [11,2,1],
      [14,6,3],
      [14,15,13],
      [15,14,3],
      [7,16,12],
      [12,1,7],
      [15,3,5],
      [5,17,15],
      [17,5,4],
      [4,18,17],
      [0,19,7],
      [16,7,19],
      [14,13,8],
      [9,8,13],
      [14,0,6],
      [0,14,19],
      [11,4,2],
      [4,11,18],
      [17,10,15],
      [13,15,10],
      [9,13,10],
      [8,16,19],
      [19,14,8],
      [10,17,18],
      [16,8,18],
      [8,10,18],
      [11,12,16],
      [16,18,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.3,-2.761],[1.458,4.93]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,3.1,0.615],[4.29,6.35,0.615],[7.36,9.42,0.615],[10.43,12.49,0.615]],
    depth: 0.41,
    arch: 0,
    crown: 13.13,
    sill: false,
    ledge: 3.62,
  },
];

await canalBuilding(survey, facades, {
  slug: "akoleienstraat-8-amsterdam",
  name: "Akoleienstraat 8 (Amsterdam)",
  description: "Akoleienstraat 8 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/25/TMX7316010203-002542/pano_0006_000035/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002665?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
