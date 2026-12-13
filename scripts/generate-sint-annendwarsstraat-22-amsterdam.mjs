// Sint Annendwarsstraat 22 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171875",
  origin: [121612.04,487451.11],
  groundHeight: 43.154,
  groundSamplePoints: [[1.242,3.027],[2.342,2.572],[0.141,3.482],[1.643,3.997]],
  groundNapM: 0.164,
  parts: [
  {
    vertices: [
      [1.395,-2.709,-0.55],
      [-2.878,-0.786,-0.55],
      [-1.475,2.695,-0.55],
      [2.432,1.022,-0.55],
      [2.455,1.074,-0.55],
      [2.926,0.874,-0.55],
      [-2.878,-0.786,6.988],
      [1.395,-2.709,7.055],
      [2.455,1.074,6.888],
      [2.432,1.022,6.89],
      [2.926,0.874,6.895],
      [-1.475,2.695,6.833],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [6,1,0],
      [0,7,6],
      [8,4,3],
      [3,9,8],
      [4,8,5],
      [10,5,8],
      [5,10,0],
      [7,0,10],
      [2,11,3],
      [9,3,11],
      [11,2,1],
      [1,6,11],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.926,0.869],[-1.475,2.69]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.62,0.516],[4.7,6.19,0.516]],
    depth: 0.41,
    arch: 0.35,
    crown: 6.83,
    sill: true,
    ledge: 4.14,
  },
];

await canalBuilding(survey, facades, {
  slug: "sint-annendwarsstraat-22-amsterdam",
  name: "Sint Annendwarsstraat 22 (Amsterdam)",
  description: "Sint Annendwarsstraat 22 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005007?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
