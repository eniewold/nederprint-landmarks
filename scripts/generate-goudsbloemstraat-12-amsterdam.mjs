// Goudsbloemstraat 12 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169136",
  origin: [120893.08,488255.22],
  groundHeight: 43.516,
  groundSamplePoints: [[1.807,-7.237],[2.952,-6.942],[0.662,-7.533],[2.069,-8.254]],
  groundNapM: 0.526,
  parts: [
  {
    vertices: [
      [-0.821,-6.51,-0.55],
      [-3.795,6.14,-0.55],
      [-1.739,6.623,-0.55],
      [-1.42,5.265,-0.55],
      [1.127,5.864,-0.55],
      [3.759,-5.327,-0.55],
      [-1.42,5.265,12.521],
      [-1.739,6.623,12.488],
      [1.127,5.864,12.515],
      [-3.795,6.14,12.494],
      [-0.821,-6.51,12.798],
      [3.759,-5.327,12.784],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [2,7,3],
      [6,3,7],
      [3,6,8],
      [8,4,3],
      [9,1,0],
      [0,10,9],
      [1,9,7],
      [7,2,1],
      [11,0,5],
      [0,11,10],
      [4,8,5],
      [11,5,8],
      [9,10,6],
      [6,7,9],
      [11,8,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.821,-6.521],[3.76,-5.339]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.0,0.512],[4.19,6.16,0.512],[7.17,9.13,0.512],[10.14,12.1,0.512]],
    depth: 0.41,
    arch: 0,
    crown: 12.74,
    sill: false,
    ledge: 3.52,
  },
];

await canalBuilding(survey, facades, {
  slug: "goudsbloemstraat-12-amsterdam",
  name: "Goudsbloemstraat 12 (Amsterdam)",
  description: "Goudsbloemstraat 12 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track39_Sphere_00076/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003730?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
