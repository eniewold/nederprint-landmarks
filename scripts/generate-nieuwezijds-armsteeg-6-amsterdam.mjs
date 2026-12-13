// Nieuwezijds Armsteeg 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178412",
  origin: [121573.86,487810.87],
  groundHeight: 44.237,
  groundSamplePoints: [[0.389,-4.074],[1.341,-4.021],[-0.564,-4.127],[0.447,-5.122]],
  groundNapM: 1.247,
  parts: [
  {
    vertices: [
      [2.221,-2.636,-0.55],
      [-1.591,-2.845,-0.55],
      [-2.209,2.564,-0.55],
      [1.559,2.872,-0.55],
      [-1.591,-2.845,9.535],
      [2.221,-2.636,9.633],
      [1.559,2.872,9.575],
      [-2.209,2.564,9.478],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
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
    line: [[-1.591,-2.831],[2.22,-2.621]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.39,0.72],[4.47,6.22,0.58],[7.12,8.87,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.51,
    sill: true,
    ledge: 3.91,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwezijds-armsteeg-6-amsterdam",
  name: "Nieuwezijds Armsteeg 6 (Amsterdam)",
  description: "Nieuwezijds Armsteeg 6 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004688?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
