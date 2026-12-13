// Elandsgracht 61 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168949",
  origin: [120480.69,486944.61],
  groundHeight: 43.435,
  groundSamplePoints: [[-3.895,7.423],[-2.806,7.99],[-4.984,6.856],[-4.38,8.354]],
  groundNapM: 0.445,
  parts: [
  {
    vertices: [
      [5.483,-5.033,-0.55],
      [1.026,-7.354,-0.55],
      [-5.449,5.078,-0.55],
      [-1.092,7.349,-0.55],
      [-1.092,7.349,14.912],
      [1.026,-7.354,14.925],
      [5.483,-5.033,14.929],
      [-5.449,5.078,14.907],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [0,6,5],
      [3,4,0],
      [6,0,4],
      [7,2,1],
      [1,5,7],
      [2,7,3],
      [4,3,7],
      [5,6,4],
      [4,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.093,7.36],[-5.45,5.091]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.81,0.534],[4.0,5.8,0.534],[6.81,8.61,0.534],[9.62,11.42,0.534],[12.43,14.23,0.534]],
    depth: 0.41,
    arch: 0,
    crown: 14.87,
    sill: false,
    ledge: 3.33,
  },
  {
    line: [[1.026,-7.343],[5.483,-5.022]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.81,0.546],[4.0,5.81,0.546],[6.82,8.62,0.546],[9.63,11.43,0.546],[12.44,14.25,0.546]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsgracht-61-amsterdam",
  name: "Elandsgracht 61 (Amsterdam)",
  description: "Elandsgracht 61 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002818?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
