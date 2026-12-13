// Gasthuismolensteeg 16 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177360",
  origin: [120970.17,487275.14],
  groundHeight: 44.535,
  groundSamplePoints: [[-0.481,-3.944],[-1.372,-3.833],[0.409,-4.054],[-0.61,-4.986]],
  groundNapM: 1.545,
  parts: [
  {
    vertices: [
      [1.467,-2.811,-0.55],
      [-2.095,-2.368,-0.55],
      [-1.465,2.836,-0.55],
      [2.098,2.405,-0.55],
      [-2.095,-2.368,11.618],
      [1.467,-2.811,11.59],
      [2.098,2.405,11.649],
      [-1.465,2.836,11.677],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.096,-2.383],[1.466,-2.825]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.21,0.72],[5.29,7.66,0.58],[8.56,10.92,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.56,
    sill: true,
    ledge: 4.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "gasthuismolensteeg-16-amsterdam",
  name: "Gasthuismolensteeg 16 (Amsterdam)",
  description: "Gasthuismolensteeg 16 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/03/17/TMX7316010203-002045/pano_0001_002205/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003680?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
