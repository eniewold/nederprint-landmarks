// Buiten Dommersstraat 2–8 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167826",
  origin: [120914.36,488553.99],
  groundHeight: 45.165,
  groundSamplePoints: [[3.109,-2.884],[4.674,-1.202],[1.543,-4.567],[3.877,-3.6]],
  groundNapM: 2.175,
  parts: [
  {
    vertices: [
      [1.003,5.34,-0.55],
      [5.25,1.403,-0.55],
      [-1.01,-5.327,-0.55],
      [-5.246,-1.401,-0.55],
      [5.25,1.403,11.492],
      [1.003,5.34,11.472],
      [-1.01,-5.327,11.446],
      [-5.246,-1.401,11.426],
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
    line: [[-1.01,-5.33],[5.25,1.4]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.67,0.661],[3.86,5.49,0.65],[6.5,8.13,0.65],[9.14,10.77,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.41,
    sill: false,
    ledge: 3.19,
  },
  {
    line: [[5.25,1.4],[1.002,5.337]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.68,0.617],[3.87,5.5,0.617],[6.51,8.15,0.617],[9.16,10.79,0.617]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-5.245,-1.404],[-1.01,-5.33]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.67,0.616],[3.86,5.48,0.616],[6.49,8.12,0.616],[9.13,10.75,0.616]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "buiten-dommersstraat-28-amsterdam",
  name: "Buiten Dommersstraat 2–8 (Amsterdam)",
  description: "Buiten Dommersstraat 2–8 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02806/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003035?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
