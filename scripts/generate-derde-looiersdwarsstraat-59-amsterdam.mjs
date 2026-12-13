// Derde Looiersdwarsstraat 5–9 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174547",
  origin: [120418.36,486874.99],
  groundHeight: 43.45,
  groundSamplePoints: [[6.892,3.557],[5.409,6.798],[8.374,0.316],[7.846,3.994]],
  groundNapM: 0.46,
  parts: [
  {
    vertices: [
      [-8.063,3.689,-0.55],
      [2.708,9.519,-0.55],
      [8.577,-3.475,-0.55],
      [-2.859,-9.337,-0.55],
      [-8.57,3.471,-0.55],
      [1.372,8.796,-0.55],
      [7.974,-2.139,-0.55],
      [-2.859,-9.337,14.778],
      [8.577,-3.475,14.624],
      [7.974,-2.139,12.029],
      [7.974,-2.139,14.622],
      [6.39,-2.139,14.639],
      [-8.57,3.471,14.758],
      [-8.063,3.689,14.752],
      [2.708,9.519,11.873],
      [1.372,8.796,14.624],
    ],
    faces: [
      [6,5,1],
      [3,6,2],
      [0,3,4],
      [6,0,5],
      [6,3,0],
      [8,3,2],
      [3,8,7],
      [9,10,8],
      [2,6,9],
      [9,8,2],
      [9,11,10],
      [12,4,3],
      [3,7,12],
      [4,12,13],
      [13,0,4],
      [5,15,14],
      [14,1,5],
      [0,13,15],
      [15,5,0],
      [1,14,6],
      [9,6,14],
      [8,10,11],
      [12,7,13],
      [11,15,13],
      [8,11,7],
      [11,13,7],
      [15,11,9],
      [9,14,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-8.581,3.429],[-2.871,-9.38]],
    margin: 0.44,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,2.78,0.571],[3.97,5.74,0.571],[6.75,8.52,0.571],[9.53,11.3,0.571],[12.31,14.08,0.571]],
    depth: 0.41,
    arch: 0,
    crown: 14.72,
    sill: false,
    ledge: 3.3,
  },
  {
    line: [[8.629,-3.486],[2.699,9.477]],
    margin: 0.44,
    bays: 6,
    entrance: -1,
    storeys: [[0.53,3.03,0.578],[4.22,6.21,0.578],[7.22,9.21,0.578],[10.22,12.21,0.578]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "derde-looiersdwarsstraat-59-amsterdam",
  name: "Derde Looiersdwarsstraat 5–9 (Amsterdam)",
  description: "Derde Looiersdwarsstraat 5–9 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 6 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-00-02_00191/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002610?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
