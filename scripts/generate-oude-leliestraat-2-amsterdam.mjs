// Oude Leliestraat 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175927",
  origin: [121064.23,487539.71],
  groundHeight: 44.459,
  groundSamplePoints: [[-1.917,-3.792],[-1.016,-4.165],[-2.817,-3.42],[-2.318,-4.763]],
  groundNapM: 1.469,
  parts: [
  {
    vertices: [
      [-0.39,3.308,-0.55],
      [3.188,1.778,-0.55],
      [0.4,-3.283,-0.55],
      [-3.2,-1.792,-0.55],
      [3.188,1.778,10.288],
      [-0.39,3.308,10.184],
      [0.4,-3.283,10.308],
      [-3.2,-1.792,10.204],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.201,-1.8],[0.4,-3.29]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.67,0.72],[4.75,6.7,0.58],[7.6,9.55,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.19,
    sill: true,
    ledge: 4.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "oude-leliestraat-2-amsterdam",
  name: "Oude Leliestraat 2 (Amsterdam)",
  description: "Oude Leliestraat 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track11_Sphere_00018/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004762?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
