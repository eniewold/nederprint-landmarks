// Conradstraat 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180730",
  origin: [123657.55,486889.91],
  groundHeight: 43.713,
  groundSamplePoints: [[-2.84,2.86],[-2.34,3.357],[-3.339,2.364],[-3.58,3.605]],
  groundNapM: 0.723,
  parts: [
  {
    vertices: [
      [2.893,-0.904,-0.55],
      [0.895,-2.89,-0.55],
      [-2.885,0.912,-0.55],
      [-0.888,2.898,-0.55],
      [0.895,-2.89,2.414],
      [2.893,-0.904,2.406],
      [-0.888,2.898,2.477],
      [-2.885,0.912,2.486],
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
    line: [[-0.889,2.896],[-2.886,0.91]],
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
  slug: "conradstraat-10-12180730-amsterdam",
  name: "Conradstraat 10 (Amsterdam)",
  description: "Conradstraat 10 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_01991/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003128?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
