// Rozenstraat 34 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173998",
  origin: [120577.88,487383.86],
  groundHeight: 43.269,
  groundSamplePoints: [[-2.271,5.639],[-3.478,5.156],[-1.065,6.123],[-2.662,6.614]],
  groundNapM: 0.279,
  parts: [
  {
    vertices: [
      [-4.182,3.407,-0.55],
      [0.645,5.342,-0.55],
      [4.147,-3.39,-0.55],
      [-0.578,-5.434,-0.55],
      [0.645,5.342,8.143],
      [-4.182,3.407,8.27],
      [4.147,-3.39,8.283],
      [-0.578,-5.434,8.411],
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
    line: [[0.644,5.354],[-4.182,3.419]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.36,0.565],[5.44,7.5,0.565]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.14,
    sill: true,
    ledge: 4.88,
  },
  {
    line: [[-0.579,-5.422],[4.147,-3.377]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.43,0.56],[5.51,7.62,0.56]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozenstraat-34-amsterdam",
  name: "Rozenstraat 34 (Amsterdam)",
  description: "Rozenstraat 34 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004425?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
