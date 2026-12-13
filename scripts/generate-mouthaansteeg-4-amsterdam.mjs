// Mouthaansteeg 4 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176513",
  origin: [120870.43,488416.77],
  groundHeight: 43.525,
  groundSamplePoints: [[3.502,-3.228],[2.86,-3.931],[4.145,-2.525],[4.278,-3.936]],
  groundNapM: 0.535,
  parts: [
  {
    vertices: [
      [-3.804,0.916,-0.55],
      [-1.221,3.716,-0.55],
      [3.791,-0.907,-0.55],
      [1.221,-3.721,-0.55],
      [-1.221,3.716,5.875],
      [-3.804,0.916,5.821],
      [3.791,-0.907,5.734],
      [1.221,-3.721,5.68],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.221,-3.724],[3.79,-0.911]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.56,0.72],[3.75,5.02,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 5.66,
    sill: false,
    ledge: 3.08,
  },
];

await canalBuilding(survey, facades, {
  slug: "mouthaansteeg-4-amsterdam",
  name: "Mouthaansteeg 4 (Amsterdam)",
  description: "Mouthaansteeg 4 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003820?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
