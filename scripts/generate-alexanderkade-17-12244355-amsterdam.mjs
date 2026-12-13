// Alexanderkade 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244355",
  origin: [123263.5,486323.1],
  groundHeight: 44.022,
  groundSamplePoints: [[0.443,3.926],[1.163,3.845],[-0.278,4.006],[0.56,4.969]],
  groundNapM: 1.032,
  parts: [
  {
    vertices: [
      [1.153,-2.745,-0.55],
      [-1.728,-2.422,-0.55],
      [-1.152,2.744,-0.55],
      [1.731,2.423,-0.55],
      [-1.728,-2.422,2.52],
      [1.153,-2.745,2.507],
      [1.731,2.423,2.367],
      [-1.152,2.744,2.38],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.725,-2.422],[1.157,-2.745]],
    margin: 0.43,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.82,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "alexanderkade-17-12244355-amsterdam",
  name: "Alexanderkade 17 (Amsterdam)",
  description: "Alexanderkade 17 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002683?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
