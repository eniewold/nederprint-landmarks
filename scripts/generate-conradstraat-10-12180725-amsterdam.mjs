// Conradstraat 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180725",
  origin: [123659.55,486891.9],
  groundHeight: 43.709,
  groundSamplePoints: [[-2.843,2.856],[-3.342,2.359],[-2.344,3.352],[-3.584,3.6]],
  groundNapM: 0.719,
  parts: [
  {
    vertices: [
      [-2.888,0.908,-0.55],
      [-0.893,2.893,-0.55],
      [2.889,-0.907,-0.55],
      [0.893,-2.894,-0.55],
      [-0.893,2.893,2.484],
      [-2.888,0.908,2.491],
      [2.889,-0.907,2.41],
      [0.893,-2.894,2.418],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.893,2.892],[-2.889,0.906]],
    margin: 0.43,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.8,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "conradstraat-10-12180725-amsterdam",
  name: "Conradstraat 10 (Amsterdam)",
  description: "Conradstraat 10 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_01991/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003128?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
