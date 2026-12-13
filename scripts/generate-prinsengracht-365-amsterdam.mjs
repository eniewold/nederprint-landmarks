// Prinsengracht 365 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173597",
  origin: [120698.17,487224.51],
  groundHeight: 43.107,
  groundSamplePoints: [[0.228,3.916],[1.514,3.837],[-1.058,3.995],[0.293,4.964]],
  groundNapM: 0.117,
  parts: [
  {
    vertices: [
      [2.399,-2.763,-0.55],
      [-2.739,-2.335,-0.55],
      [-2.425,2.742,-0.55],
      [2.718,2.424,-0.55],
      [2.552,-0.267,-0.55],
      [-2.584,0.164,-0.55],
      [2.552,-0.267,9.302],
      [2.718,2.424,5.429],
      [-2.425,2.742,5.643],
      [-2.584,0.164,9.352],
      [-2.739,-2.335,5.541],
      [2.399,-2.763,5.494],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [3,7,4],
      [6,4,7],
      [8,2,5],
      [5,9,8],
      [2,8,7],
      [7,3,2],
      [10,5,1],
      [5,10,9],
      [11,1,0],
      [1,11,10],
      [4,6,11],
      [11,0,4],
      [9,6,8],
      [7,8,6],
      [11,6,9],
      [9,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.717,2.41],[-2.427,2.727]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.23,0.56],[4.31,5.57,0.56]],
    depth: 0.41,
    arch: 0.35,
    crown: 6.21,
    sill: true,
    ledge: 3.75,
  },
  {
    line: [[-2.74,-2.349],[2.397,-2.778]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.25,0.56],[4.33,5.61,0.56]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-365-amsterdam",
  name: "Prinsengracht 365 (Amsterdam)",
  description: "Prinsengracht 365 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004580?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
