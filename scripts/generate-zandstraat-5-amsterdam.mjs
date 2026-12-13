// Zandstraat 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171543",
  origin: [121741.42,487050.21],
  groundHeight: 43.824,
  groundSamplePoints: [[-2.076,-4.73],[0.004,-5.509],[-4.155,-3.95],[-2.445,-5.713]],
  groundNapM: 0.834,
  parts: [
  {
    vertices: [
      [-5.761,-1.906,-0.55],
      [-2.983,4.165,-0.55],
      [-2.71,4.952,-0.55],
      [5.779,2.018,-0.55],
      [2.557,-5.025,-0.55],
      [3.02,-4.014,-0.55],
      [-5.253,-0.796,-0.55],
      [2.557,-5.025,10.439],
      [3.02,-4.014,12.517],
      [-2.71,4.952,12.604],
      [-2.983,4.165,12.598],
      [5.779,2.018,12.56],
      [-5.761,-1.906,10.282],
      [-5.253,-0.796,12.563],
    ],
    faces: [
      [6,4,0],
      [1,2,3],
      [4,6,5],
      [5,1,3],
      [1,5,6],
      [5,8,7],
      [7,4,5],
      [10,2,1],
      [2,10,9],
      [2,9,11],
      [11,3,2],
      [12,0,4],
      [4,7,12],
      [12,6,0],
      [6,12,13],
      [3,11,8],
      [8,5,3],
      [13,1,6],
      [1,13,10],
      [13,12,7],
      [7,8,13],
      [11,9,10],
      [13,8,10],
      [11,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.761,-1.906],[2.557,-5.025]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.63,0.648],[3.82,5.42,0.648],[6.43,8.02,0.648],[9.03,10.62,0.648]],
    depth: 0.41,
    arch: 0,
    crown: 11.26,
    sill: false,
    ledge: 3.15,
  },
];

await canalBuilding(survey, facades, {
  slug: "zandstraat-5-amsterdam",
  name: "Zandstraat 5 (Amsterdam)",
  description: "Zandstraat 5 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1041_Track20_Sphere_00181/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005552?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
