// Wijngaardsstraatje 9–11 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178072",
  origin: [121803.73,487677.05],
  groundHeight: 44.214,
  groundSamplePoints: [[-2.681,-4.383],[-4.234,-3.49],[-1.127,-5.275],[-3.204,-5.293]],
  groundNapM: 1.224,
  parts: [
  {
    vertices: [
      [-0.932,5.073,-0.55],
      [5.05,1.359,-0.55],
      [1.099,-4.994,-0.55],
      [-5.114,-1.425,-0.55],
      [-4.949,-1.167,-0.55],
      [-0.81,4.997,-0.55],
      [4.23,0.041,-0.55],
      [-0.81,4.997,15.408],
      [-0.81,4.997,3.665],
      [-0.932,5.073,15.354],
      [5.05,1.359,3.011],
      [4.23,0.041,3.78],
      [4.23,0.041,6.701],
      [-1.11,4.529,3.941],
      [-1.11,4.529,6.798],
      [-4.949,-1.167,6.44],
      [-5.114,-1.425,6.424],
      [1.099,-4.994,6.39],
      [-4.949,-1.167,15.39],
      [-4.812,-1.247,15.449],
      [-4.812,-1.247,6.439],
      [-1.11,4.529,15.411],
    ],
    faces: [
      [4,2,3],
      [5,4,0],
      [5,1,6],
      [2,4,6],
      [4,5,6],
      [0,9,8],
      [8,5,0],
      [7,8,9],
      [5,8,10],
      [10,1,5],
      [1,10,6],
      [11,6,10],
      [13,14,12],
      [12,11,13],
      [16,4,3],
      [4,16,15],
      [17,3,2],
      [3,17,16],
      [15,0,4],
      [15,18,9],
      [0,15,9],
      [14,21,19],
      [19,20,14],
      [18,15,20],
      [20,19,18],
      [11,12,17],
      [2,6,11],
      [11,17,2],
      [8,7,14],
      [14,13,8],
      [21,14,7],
      [18,19,21],
      [7,9,21],
      [18,21,9],
      [15,16,20],
      [12,14,20],
      [17,20,16],
      [17,12,20],
      [11,10,13],
      [8,13,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.115,-1.427],[1.099,-4.997]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.34,0.551],[4.42,5.74,0.551]],
    depth: 0.41,
    arch: 0.35,
    crown: 6.38,
    sill: true,
    ledge: 3.86,
  },
];

await canalBuilding(survey, facades, {
  slug: "wijngaardsstraatje-911-amsterdam",
  name: "Wijngaardsstraatje 9–11 (Amsterdam)",
  description: "Wijngaardsstraatje 9–11 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004880?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
