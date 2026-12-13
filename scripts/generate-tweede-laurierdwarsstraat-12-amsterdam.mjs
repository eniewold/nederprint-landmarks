// Tweede Laurierdwarsstraat 12 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174713",
  origin: [120382.35,487244.54],
  groundHeight: 43.682,
  groundSamplePoints: [[1.939,-4.777],[-0.114,-5.605],[3.992,-3.95],[2.332,-5.751]],
  groundNapM: 0.692,
  parts: [
  {
    vertices: [
      [5.541,-1.882,-0.55],
      [-2.67,-5.192,-0.55],
      [-5.53,1.848,-0.55],
      [2.679,5.158,-0.55],
      [0.877,4.432,-0.55],
      [4.925,-0.368,-0.55],
      [4.404,-2.341,-0.55],
      [3.898,-1.368,11.337],
      [3.898,-1.368,8.458],
      [0.877,4.432,8.422],
      [0.877,4.432,11.329],
      [-5.53,1.848,11.287],
      [-2.67,-5.192,11.292],
      [4.925,-0.368,8.47],
      [2.679,5.158,8.444],
      [5.541,-1.882,9.878],
      [4.404,-2.341,9.434],
      [4.404,-2.341,11.338],
    ],
    faces: [
      [5,4,3],
      [5,0,6],
      [4,1,2],
      [6,4,5],
      [1,4,6],
      [9,10,8],
      [7,8,10],
      [11,2,1],
      [1,12,11],
      [3,14,5],
      [13,5,14],
      [5,13,0],
      [15,0,13],
      [16,1,6],
      [16,17,12],
      [1,16,12],
      [8,7,16],
      [17,16,7],
      [2,11,9],
      [9,4,2],
      [10,9,11],
      [4,9,3],
      [14,3,9],
      [16,6,0],
      [0,15,16],
      [17,7,12],
      [11,12,7],
      [10,11,7],
      [8,13,9],
      [14,9,13],
      [13,8,15],
      [16,15,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.54,-1.87],[2.679,5.171]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.59,0.58],[3.78,5.27,0.58],[6.28,7.77,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.41,
    sill: false,
    ledge: 3.11,
  },
  {
    line: [[-2.671,-5.18],[5.54,-1.87]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.32,0.646],[4.51,6.74,0.646],[7.75,9.97,0.646]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-laurierdwarsstraat-12-amsterdam",
  name: "Tweede Laurierdwarsstraat 12 (Amsterdam)",
  description: "Tweede Laurierdwarsstraat 12 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01376/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002585?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
