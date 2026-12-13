// Fokke Simonszstraat 96 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180054",
  origin: [121522.22,485907.98],
  groundHeight: 43.224,
  groundSamplePoints: [[0.298,4.907],[1.385,4.738],[-0.789,5.075],[0.458,5.944]],
  groundNapM: 0.234,
  parts: [
  {
    vertices: [
      [2.459,-3.768,-0.55],
      [-2.63,-2.981,-0.55],
      [-2.083,3.922,-0.55],
      [2.265,3.249,-0.55],
      [2.364,-0.352,-0.55],
      [-2.364,0.381,-0.55],
      [-2.364,0.381,14.975],
      [-2.63,-2.981,11.319],
      [-2.083,3.922,11.934],
      [2.265,3.249,11.973],
      [2.364,-0.352,15.019],
      [2.459,-3.768,11.37],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [2,8,3],
      [9,3,8],
      [3,9,4],
      [10,4,9],
      [7,1,0],
      [0,11,7],
      [4,10,11],
      [11,0,4],
      [8,6,9],
      [10,9,6],
      [11,10,6],
      [6,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.265,3.236],[-2.083,3.909]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.33,0.72],[4.41,6.25,0.58],[7.15,8.99,0.58],[9.89,11.73,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.37,
    sill: true,
    ledge: 3.85,
  },
];

await canalBuilding(survey, facades, {
  slug: "fokke-simonszstraat-96-amsterdam",
  name: "Fokke Simonszstraat 96 (Amsterdam)",
  description: "Fokke Simonszstraat 96 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241203_1333_Track11_Sphere_00005/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002892?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
