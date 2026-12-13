// Staalstraat 32 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178632",
  origin: [121707.13,486805.76],
  groundHeight: 44.348,
  groundSamplePoints: [[0.574,4.544],[2.334,4.369],[-1.185,4.719],[0.678,5.589]],
  groundNapM: 1.358,
  parts: [
  {
    vertices: [
      [3.239,-3.618,-0.55],
      [-4.133,-2.794,-0.55],
      [-3.076,3.537,-0.55],
      [-0.993,3.337,-0.55],
      [-0.984,3.436,-0.55],
      [1.941,3.143,-0.55],
      [1.932,3.042,-0.55],
      [3.961,2.838,-0.55],
      [-3.286,2.28,-0.55],
      [3.832,1.682,-0.55],
      [1.932,3.042,10.008],
      [1.941,3.143,9.741],
      [3.961,2.838,9.885],
      [-0.984,3.436,9.921],
      [-0.993,3.337,10.185],
      [-4.133,-2.794,13.868],
      [3.239,-3.618,13.881],
      [-3.076,3.537,10.334],
      [3.832,1.682,13.729],
      [3.832,1.682,12.981],
      [1.881,1.638,13.733],
      [-3.286,2.28,13.722],
    ],
    faces: [
      [3,1,8],
      [8,2,3],
      [3,4,5],
      [6,7,9],
      [1,3,0],
      [6,3,5],
      [0,6,9],
      [0,3,6],
      [5,11,6],
      [10,6,11],
      [6,10,12],
      [12,7,6],
      [13,4,3],
      [3,14,13],
      [4,13,11],
      [11,5,4],
      [15,1,0],
      [0,16,15],
      [2,17,14],
      [14,3,2],
      [19,20,18],
      [7,12,9],
      [19,9,12],
      [19,18,16],
      [0,9,19],
      [19,16,0],
      [17,2,8],
      [8,21,17],
      [21,8,1],
      [1,15,21],
      [14,17,21],
      [11,13,10],
      [19,12,10],
      [21,20,14],
      [14,10,13],
      [19,10,20],
      [10,14,20],
      [16,18,20],
      [21,15,20],
      [16,20,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.96,2.851],[-3.078,3.55]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.12,0.545],[5.2,7.48,0.545],[8.38,10.65,0.545]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.29,
    sill: true,
    ledge: 4.64,
  },
];

await canalBuilding(survey, facades, {
  slug: "staalstraat-32-amsterdam",
  name: "Staalstraat 32 (Amsterdam)",
  description: "Staalstraat 32 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/26/TMX7316010203-002546/pano_0001_000081/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005026?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
