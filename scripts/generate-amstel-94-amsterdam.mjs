// Amstel 94 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171129",
  origin: [121591.69,486647.41],
  groundHeight: 43.603,
  groundSamplePoints: [[4.171,0.372],[4.344,-1.482],[3.999,2.225],[5.217,0.469]],
  groundNapM: 0.613,
  parts: [
  {
    vertices: [
      [3.173,-3.454,-0.55],
      [-2.486,-3.878,-0.55],
      [-3.193,3.38,-0.55],
      [2.483,3.958,-0.55],
      [-0.282,3.676,-0.55],
      [0.357,-3.665,-0.55],
      [2.483,3.958,9.749],
      [-0.282,3.676,13.876],
      [-2.486,-3.878,9.499],
      [0.357,-3.665,13.931],
      [3.173,-3.454,9.738],
      [-3.193,3.38,9.328],
    ],
    faces: [
      [5,3,0],
      [4,5,1],
      [1,2,4],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,10],
      [10,0,3],
      [11,2,1],
      [1,8,11],
      [2,11,4],
      [7,4,11],
      [10,5,0],
      [5,10,9],
      [9,11,8],
      [11,9,7],
      [6,7,10],
      [9,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.172,-3.46],[2.482,3.953]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.8,0.57],[4.88,6.91,0.57],[7.81,9.85,0.57]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.49,
    sill: true,
    ledge: 4.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "amstel-94-amsterdam",
  name: "Amstel 94 (Amsterdam)",
  description: "Amstel 94 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002701?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
