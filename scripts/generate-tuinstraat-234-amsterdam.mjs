// Tuinstraat 234 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168220",
  origin: [120429.77,487749.63],
  groundHeight: 43.781,
  groundSamplePoints: [[-2.039,5.899],[-3.314,5.468],[-0.763,6.33],[-2.375,6.894]],
  groundNapM: 0.791,
  parts: [
  {
    vertices: [
      [0.948,5.471,-0.55],
      [4.098,-3.556,-0.55],
      [-0.991,-5.318,-0.55],
      [-4.155,3.748,-0.55],
      [-0.776,4.869,-0.55],
      [-0.776,4.869,9.242],
      [-4.155,3.748,9.203],
      [0.948,5.471,9.262],
      [-0.991,-5.318,9.334],
      [4.098,-3.556,9.393],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [1,4,0],
      [3,6,4],
      [5,4,6],
      [4,5,0],
      [7,0,5],
      [8,2,1],
      [1,9,8],
      [6,3,2],
      [2,8,6],
      [0,7,1],
      [9,1,7],
      [6,8,5],
      [9,7,5],
      [9,5,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.937,-5.473],[4.159,-3.73]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.89,0.583],[4.08,5.87,0.583],[6.88,8.66,0.583]],
    depth: 0.41,
    arch: 0,
    crown: 9.3,
    sill: false,
    ledge: 3.41,
  },
  {
    line: [[0.945,5.482],[-4.158,3.758]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.85,0.583],[4.04,5.78,0.583],[6.79,8.54,0.583]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tuinstraat-234-amsterdam",
  name: "Tuinstraat 234 (Amsterdam)",
  description: "Tuinstraat 234 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00996/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005159?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
