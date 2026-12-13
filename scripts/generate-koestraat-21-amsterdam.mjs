// Koestraat 21 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178457",
  origin: [121745.36,487228.45],
  groundHeight: 43.803,
  groundSamplePoints: [[-2.299,-4.112],[-3.297,-3.549],[-1.302,-4.674],[-2.815,-5.027]],
  groundNapM: 0.813,
  parts: [
  {
    vertices: [
      [-0.301,4.033,-0.55],
      [3.599,1.891,-0.55],
      [0.36,-4.062,-0.55],
      [-3.631,-1.812,-0.55],
      [3.599,1.891,8.58],
      [-0.301,4.033,8.573],
      [0.36,-4.062,8.654],
      [-3.631,-1.812,8.645],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[-3.631,-1.811],[0.359,-4.061]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.65,0.72],[3.84,5.4,0.65],[6.41,7.96,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.6,
    sill: false,
    ledge: 3.17,
  },
];

await canalBuilding(survey, facades, {
  slug: "koestraat-21-amsterdam",
  name: "Koestraat 21 (Amsterdam)",
  description: "Koestraat 21 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004023?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
