// Conradstraat 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180724",
  origin: [123667.54,486899.84],
  groundHeight: 43.692,
  groundSamplePoints: [[-2.846,2.86],[-2.347,3.357],[-3.346,2.364],[-3.587,3.605]],
  groundNapM: 0.702,
  parts: [
  {
    vertices: [
      [2.886,-0.903,-0.55],
      [0.889,-2.889,-0.55],
      [-2.892,0.912,-0.55],
      [-0.896,2.897,-0.55],
      [0.889,-2.889,2.432],
      [2.886,-0.903,2.42],
      [-0.896,2.897,2.498],
      [-2.892,0.912,2.509],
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
    line: [[-0.896,2.896],[-2.893,0.91]],
    margin: 0.43,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.82,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "conradstraat-10-12180724-amsterdam",
  name: "Conradstraat 10 (Amsterdam)",
  description: "Conradstraat 10 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_01989/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003128?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
