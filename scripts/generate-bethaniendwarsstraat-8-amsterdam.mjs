// Bethaniëndwarsstraat 8 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178387",
  origin: [121678.44,487188.56],
  groundHeight: 43.784,
  groundSamplePoints: [[5.448,-2.663],[5.892,-1.873],[5.004,-3.454],[6.363,-3.177]],
  groundNapM: 0.794,
  parts: [
  {
    vertices: [
      [3.383,-3.584,-0.55],
      [-5.096,0.369,-0.55],
      [-3.476,3.604,-0.55],
      [5.16,-0.422,-0.55],
      [-1.189,2.538,-0.55],
      [-2.793,-0.704,-0.55],
      [3.383,-3.584,9.235],
      [5.16,-0.422,9.355],
      [-2.793,-0.704,9.261],
      [-2.793,-0.704,6.727],
      [-1.189,2.538,9.382],
      [-1.189,2.538,6.421],
      [-3.476,3.604,6.602],
      [-5.096,0.369,6.909],
    ],
    faces: [
      [0,4,3],
      [4,0,5],
      [5,1,2],
      [4,5,2],
      [3,7,6],
      [6,0,3],
      [9,5,0],
      [9,6,8],
      [6,9,0],
      [10,11,9],
      [9,8,10],
      [12,2,1],
      [1,13,12],
      [9,1,5],
      [1,9,13],
      [11,10,7],
      [3,4,11],
      [11,7,3],
      [2,12,11],
      [11,4,2],
      [8,6,10],
      [7,10,6],
      [13,9,12],
      [11,12,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.383,-3.583],[5.159,-0.421]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.27,0.72],[4.35,6.02,0.58],[6.92,8.59,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.23,
    sill: true,
    ledge: 3.79,
  },
];

await canalBuilding(survey, facades, {
  slug: "bethaniendwarsstraat-8-amsterdam",
  name: "Bethaniëndwarsstraat 8 (Amsterdam)",
  description: "Bethaniëndwarsstraat 8 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002918?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
