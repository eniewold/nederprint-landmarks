// Prinsenstraat 16 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176563",
  origin: [120944.56,487896.98],
  groundHeight: 44.28,
  groundSamplePoints: [[-2.977,-5.354],[-4.287,-4.609],[-1.667,-6.099],[-3.496,-6.267]],
  groundNapM: 1.29,
  parts: [
  {
    vertices: [
      [-4.126,-3.135,-0.55],
      [-4.929,-2.679,-0.55],
      [-0.08,5.845,-0.55],
      [3.412,3.859,-0.55],
      [2.998,3.129,-0.55],
      [4.744,2.137,-0.55],
      [0.379,-5.538,-0.55],
      [-4.117,-3.07,-0.55],
      [-2.626,1.37,-0.55],
      [2.609,-1.617,-0.55],
      [2.998,3.129,12.995],
      [3.412,3.859,12.174],
      [4.744,2.137,12.983],
      [-0.08,5.845,12.199],
      [-2.626,1.37,17.245],
      [0.379,-5.538,12.71],
      [2.609,-1.617,17.216],
      [-4.117,-3.07,12.651],
      [-4.929,-2.679,12.593],
      [-4.126,-3.135,12.59],
    ],
    faces: [
      [4,2,3],
      [4,5,9],
      [9,6,7],
      [7,0,1],
      [2,4,8],
      [8,9,7],
      [8,7,1],
      [9,8,4],
      [3,11,4],
      [10,4,11],
      [4,10,12],
      [12,5,4],
      [13,2,8],
      [8,14,13],
      [2,13,11],
      [11,3,2],
      [9,16,15],
      [15,6,9],
      [17,7,6],
      [6,15,17],
      [5,12,9],
      [16,9,12],
      [18,8,1],
      [8,18,14],
      [7,17,19],
      [19,0,7],
      [19,1,0],
      [1,19,18],
      [13,14,10],
      [10,11,13],
      [16,12,10],
      [16,10,14],
      [16,14,17],
      [17,15,16],
      [18,19,17],
      [18,17,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.93,-2.691],[0.31,-5.67]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.08,0.635],[4.27,6.31,0.635],[7.32,9.36,0.635],[10.37,12.41,0.635]],
    depth: 0.41,
    arch: 0,
    crown: 13.05,
    sill: false,
    ledge: 3.6,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsenstraat-16-amsterdam",
  name: "Prinsenstraat 16 (Amsterdam)",
  description: "Prinsenstraat 16 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track37_Sphere_00013/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004582?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
