// Montelbaanstraat 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182156",
  origin: [122098.66,487305.16],
  groundHeight: 44.716,
  groundSamplePoints: [[-3.791,3.343],[-5.14,1.806],[-2.443,4.88],[-4.581,4.035]],
  groundNapM: 1.726,
  parts: [
  {
    vertices: [
      [0.039,-5.555,-0.55],
      [-5.473,-0.636,-0.55],
      [-0.078,5.512,-0.55],
      [5.485,0.632,-0.55],
      [1.065,-4.404,-0.55],
      [-2.931,-2.905,-0.55],
      [2.509,3.243,-0.55],
      [1.065,-4.404,14.683],
      [5.485,0.632,14.714],
      [2.509,3.243,17.793],
      [-5.473,-0.636,13.014],
      [-2.931,-2.905,17.782],
      [-0.078,5.512,12.978],
      [0.039,-5.555,14.686],
    ],
    faces: [
      [5,4,0],
      [6,5,1],
      [1,2,6],
      [4,6,3],
      [4,5,6],
      [3,8,7],
      [7,4,3],
      [6,9,8],
      [8,3,6],
      [10,1,5],
      [5,11,10],
      [2,12,6],
      [9,6,12],
      [12,2,1],
      [1,10,12],
      [4,7,0],
      [13,0,7],
      [13,5,0],
      [5,13,11],
      [9,10,11],
      [10,9,12],
      [8,9,7],
      [13,7,11],
      [11,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.079,5.527],[-5.474,-0.622]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.81,3.52,0.614],[4.57,6.77,0.614],[7.4,9.6,0.614],[10.56,12.75,0.614]],
    depth: 0.41,
    arch: 0,
    crown: 13.67,
    sill: false,
    ledge: 3.76,
  },
  {
    line: [[0.038,-5.541],[5.484,0.647]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.85,0.617],[4.04,5.88,0.617],[6.89,8.73,0.617],[9.74,11.58,0.617],[12.59,14.43,0.617]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "montelbaanstraat-3-amsterdam",
  name: "Montelbaanstraat 3 (Amsterdam)",
  description: "Montelbaanstraat 3 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_02012/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003810?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
