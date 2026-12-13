// Warmoesstraat 125–127 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252019",
  origin: [121580.27,487460.71],
  groundHeight: 45.108,
  groundSamplePoints: [[-8.065,4.253],[-7.216,5.101],[-8.913,3.404],[-8.807,4.995]],
  groundNapM: 2.118,
  parts: [
  {
    vertices: [
      [6.222,-5.295,-0.55],
      [-8.807,1.586,-0.55],
      [-5.412,4.981,-0.55],
      [8.093,-1.204,-0.55],
      [6.222,-5.295,14.317],
      [8.093,-1.204,14.343],
      [-5.412,4.981,14.344],
      [-8.807,1.586,14.318],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,4],
      [4,0,3],
      [2,6,5],
      [5,3,2],
      [1,7,2],
      [6,2,7],
      [4,1,0],
      [1,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.413,4.995],[-8.807,1.601]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.93,0.52],[5.01,7.29,0.52],[8.19,10.47,0.52],[11.37,13.64,0.52]],
    depth: 0.41,
    arch: 0.35,
    crown: 14.28,
    sill: true,
    ledge: 4.45,
  },
];

await canalBuilding(survey, facades, {
  slug: "warmoesstraat-125127-amsterdam",
  name: "Warmoesstraat 125–127 (Amsterdam)",
  description: "Warmoesstraat 125–127 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250114_1026_Track10_Sphere_00028/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004817?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
