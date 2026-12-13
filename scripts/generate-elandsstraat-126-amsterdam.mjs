// Elandsstraat 126 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174524",
  origin: [120397.39,487060.11],
  groundHeight: 43.662,
  groundSamplePoints: [[3.392,1.762],[2.516,3.448],[4.268,0.076],[4.324,2.247]],
  groundNapM: 0.672,
  parts: [
  {
    vertices: [
      [-3.93,2.23,-0.55],
      [0.442,4.499,-0.55],
      [3.946,-2.244,-0.55],
      [-0.446,-4.526,-0.55],
      [-1.589,3.444,-0.55],
      [1.921,-3.296,-0.55],
      [0.442,4.499,3.575],
      [-1.589,3.444,7.002],
      [-3.93,2.23,3.222],
      [3.946,-2.244,3.546],
      [-0.446,-4.526,3.139],
      [1.921,-3.296,6.964],
    ],
    faces: [
      [5,1,2],
      [5,3,0],
      [1,5,4],
      [4,5,0],
      [4,7,6],
      [6,1,4],
      [0,8,4],
      [7,4,8],
      [1,6,9],
      [9,2,1],
      [10,0,3],
      [0,10,8],
      [9,5,2],
      [5,9,11],
      [10,3,5],
      [5,11,10],
      [6,7,9],
      [11,9,7],
      [8,11,7],
      [11,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.946,-2.232],[0.442,4.512]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.66,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 4.3,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsstraat-126-amsterdam",
  name: "Elandsstraat 126 (Amsterdam)",
  description: "Elandsstraat 126 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002819?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
