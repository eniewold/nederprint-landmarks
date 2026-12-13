// Lindengracht 217–219 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172706",
  origin: [120582.96,488091.36],
  groundHeight: 44.158,
  groundSamplePoints: [[1.275,-6.349],[-0.775,-6.797],[3.324,-5.902],[1.499,-7.375]],
  groundNapM: 1.168,
  parts: [
  {
    vertices: [
      [-4.858,4.309,-0.55],
      [2.882,5.903,-0.55],
      [5.085,-4.134,-0.55],
      [-3.1,-5.845,-0.55],
      [2.882,5.903,11.94],
      [-4.858,4.309,11.937],
      [5.085,-4.134,11.737],
      [-3.1,-5.845,11.733],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[2.882,5.901],[-4.858,4.307]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.79,0.598],[3.98,5.73,0.598],[6.74,8.49,0.598],[9.5,11.25,0.598]],
    depth: 0.41,
    arch: 0,
    crown: 11.89,
    sill: false,
    ledge: 3.31,
  },
  {
    line: [[-3.113,-5.926],[5.086,-4.135]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.74,0.625],[3.93,5.64,0.625],[6.65,8.35,0.625],[9.36,11.06,0.625]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindengracht-217219-amsterdam",
  name: "Lindengracht 217–219 (Amsterdam)",
  description: "Lindengracht 217–219 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01748/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004184?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
