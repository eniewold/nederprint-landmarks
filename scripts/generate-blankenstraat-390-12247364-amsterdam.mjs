// Blankenstraat 390 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247364",
  origin: [123978.12,487057.98],
  groundHeight: 44.136,
  groundSamplePoints: [[-3.507,3.542],[-4.863,2.203],[-2.151,4.881]],
  groundNapM: 1.146,
  parts: [
  {
    vertices: [
      [0.892,4.513,-0.55],
      [4.522,0.838,-0.55],
      [-0.896,-4.519,-0.55],
      [-4.532,-0.843,-0.55],
      [4.522,0.838,9.384],
      [0.892,4.513,9.058],
      [-0.896,-4.519,9.135],
      [-4.532,-0.843,8.808],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [6,2,1],
      [1,4,6],
      [3,7,0],
      [5,0,7],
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
    line: [[0.891,4.512],[-4.532,-0.844]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.74,0.582],[3.93,5.56,0.582],[6.57,8.21,0.582]],
    depth: 0.41,
    arch: 0,
    crown: 8.85,
    sill: false,
    ledge: 3.26,
  },
  {
    line: [[-4.532,-0.844],[-0.896,-4.52]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.74,0.562],[3.93,5.56,0.562],[6.57,8.21,0.562]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "blankenstraat-390-12247364-amsterdam",
  name: "Blankenstraat 390 (Amsterdam)",
  description: "Blankenstraat 390 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002951?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
