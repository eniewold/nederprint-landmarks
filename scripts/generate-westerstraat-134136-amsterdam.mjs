// Westerstraat 134–136 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172057",
  origin: [120639.36,487977.6],
  groundHeight: 43.252,
  groundSamplePoints: [[-3.42,-0.904],[-4.441,2.545],[-2.399,-4.353],[-4.427,-1.202]],
  groundNapM: 0.262,
  parts: [
  {
    vertices: [
      [-4.167,6.389,-0.55],
      [-0.095,7.52,-0.55],
      [4.272,-6.118,-0.55],
      [-0.083,-7.406,-0.55],
      [-0.421,-6.265,-0.55],
      [0.054,-6.2,-0.55],
      [-1.045,-2.555,-0.55],
      [-1.393,-2.983,-0.55],
      [-2.268,-0.027,-0.55],
      [1.873,1.374,-0.55],
      [1.873,1.374,3.632],
      [1.873,1.374,3.208],
      [-2.268,-0.027,2.998],
      [-2.268,-0.027,4.493],
      [-0.095,7.52,3.215],
      [-4.167,6.389,3.012],
      [-0.083,-7.406,4.591],
      [4.272,-6.118,3.698],
      [-1.393,-2.983,4.532],
      [-1.045,-2.555,4.439],
      [-0.421,-6.265,4.576],
      [0.054,-6.2,4.484],
    ],
    faces: [
      [6,7,8],
      [8,0,1],
      [6,2,5],
      [5,3,4],
      [9,8,1],
      [3,5,2],
      [8,9,6],
      [2,6,9],
      [12,13,10],
      [10,11,12],
      [1,14,11],
      [11,9,1],
      [12,0,8],
      [0,12,15],
      [0,15,1],
      [14,1,15],
      [17,3,2],
      [3,17,16],
      [12,8,7],
      [12,18,13],
      [18,12,7],
      [6,19,7],
      [18,7,19],
      [11,10,17],
      [2,9,11],
      [11,17,2],
      [20,4,3],
      [3,16,20],
      [19,6,5],
      [5,21,19],
      [4,20,21],
      [21,5,4],
      [12,11,14],
      [14,15,12],
      [13,18,19],
      [17,10,19],
      [20,16,21],
      [13,19,10],
      [17,21,16],
      [17,19,21],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.167,6.377],[-0.084,-7.419]],
    margin: 0.44,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,2.35,0.513]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "westerstraat-134136-amsterdam",
  name: "Westerstraat 134–136 (Amsterdam)",
  description: "Westerstraat 134–136 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 7 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004855?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
