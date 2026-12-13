// Eerste Breeuwersstraat 9 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173327",
  origin: [120814.2,488834.79],
  groundHeight: 44.324,
  groundSamplePoints: [[0.358,4.834],[-0.988,4.93],[1.705,4.738],[0.433,5.882]],
  groundNapM: 1.334,
  parts: [
  {
    vertices: [
      [2.439,-3.682,-0.55],
      [-2.946,-3.284,-0.55],
      [-2.429,3.681,-0.55],
      [-1.936,3.661,-0.55],
      [2.958,3.298,-0.55],
      [-2.946,-3.284,14.714],
      [2.439,-3.682,14.675],
      [-1.936,3.661,14.432],
      [-2.429,3.681,14.436],
      [2.958,3.298,14.396],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [1,3,0],
      [6,1,0],
      [1,6,5],
      [2,8,7],
      [7,3,2],
      [8,2,1],
      [1,5,8],
      [3,7,9],
      [9,4,3],
      [4,9,0],
      [6,0,9],
      [8,5,7],
      [9,7,6],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.956,3.296],[-2.431,3.679]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.96,0.584],[5.04,7.34,0.58],[8.24,10.54,0.58],[11.44,13.75,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 14.39,
    sill: true,
    ledge: 4.48,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-breeuwersstraat-9-amsterdam",
  name: "Eerste Breeuwersstraat 9 (Amsterdam)",
  description: "Eerste Breeuwersstraat 9 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_01016/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002534?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
