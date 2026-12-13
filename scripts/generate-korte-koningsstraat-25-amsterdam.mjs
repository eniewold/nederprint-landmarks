// Korte Koningsstraat 25 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182096",
  origin: [122056.04,487188.21],
  groundHeight: 44.703,
  groundSamplePoints: [[-4.397,-3.891],[-5.278,-3.056],[-3.516,-4.726],[-5.119,-4.653]],
  groundNapM: 1.713,
  parts: [
  {
    vertices: [
      [-4.935,-1.523,-0.55],
      [-2.309,0.513,-0.55],
      [-2.455,0.971,-0.55],
      [2.125,4.62,-0.55],
      [5.079,1.34,-0.55],
      [-1.706,-4.581,-0.55],
      [-1.706,-4.581,12.282],
      [5.079,1.34,12.547],
      [2.125,4.62,12.529],
      [-2.455,0.971,12.356],
      [-2.309,0.513,12.352],
      [-4.935,-1.523,12.254],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [6,5,4],
      [4,7,6],
      [2,9,3],
      [8,3,9],
      [10,2,1],
      [2,10,9],
      [11,0,5],
      [5,6,11],
      [3,8,4],
      [7,4,8],
      [0,11,1],
      [10,1,11],
      [8,9,10],
      [6,7,10],
      [10,11,6],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.231,-1.241],[-1.706,-4.581]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.29,0.527],[4.37,6.18,0.527],[7.08,8.88,0.527],[9.78,11.59,0.527]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.23,
    sill: true,
    ledge: 3.81,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-koningsstraat-25-amsterdam",
  name: "Korte Koningsstraat 25 (Amsterdam)",
  description: "Korte Koningsstraat 25 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1349_Track06_Sphere_00016/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004077?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
