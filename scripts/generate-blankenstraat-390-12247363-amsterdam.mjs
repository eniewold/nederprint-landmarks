// Blankenstraat 390 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247363",
  origin: [123981.69,487054.36],
  groundHeight: 44.161,
  groundSamplePoints: [[-3.667,-3.628],[-4.547,-2.739],[-2.788,-4.518],[-4.414,-4.367]],
  groundNapM: 1.171,
  parts: [
  {
    vertices: [
      [-0.947,-4.458,-0.55],
      [-4.466,-0.899,-0.55],
      [0.952,4.458,-0.55],
      [4.469,0.898,-0.55],
      [-4.466,-0.899,8.997],
      [-0.947,-4.458,9.032],
      [4.469,0.898,8.966],
      [0.952,4.458,8.93],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [6,0,3],
      [0,6,5],
      [1,4,7],
      [7,2,1],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.466,-0.9],[-0.948,-4.459]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.77,0.544],[3.96,5.64,0.544],[6.65,8.32,0.544]],
    depth: 0.41,
    arch: 0,
    crown: 8.96,
    sill: false,
    ledge: 3.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "blankenstraat-390-12247363-amsterdam",
  name: "Blankenstraat 390 (Amsterdam)",
  description: "Blankenstraat 390 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002951?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
