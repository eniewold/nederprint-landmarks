// Bloemgracht 32 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173354",
  origin: [120600.95,487614.04],
  groundHeight: 43.705,
  groundSamplePoints: [[5.412,1.936],[4.927,3.288],[5.896,0.583],[6.4,2.289]],
  groundNapM: 0.715,
  parts: [
  {
    vertices: [
      [-5.102,1.23,-0.55],
      [3.174,4.194,-0.55],
      [4.95,-0.767,-0.55],
      [-3.298,-3.811,-0.55],
      [3.174,4.194,5.842],
      [-5.102,1.23,5.848],
      [4.95,-0.767,5.857],
      [-3.298,-3.811,5.863],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.109,-1.225],[3.172,4.186]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.97,0.614],[4.05,5.17,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 5.81,
    sill: true,
    ledge: 3.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemgracht-32-amsterdam",
  name: "Bloemgracht 32 (Amsterdam)",
  description: "Bloemgracht 32 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002958?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
