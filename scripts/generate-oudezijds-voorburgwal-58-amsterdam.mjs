// Oudezijds Voorburgwal 58 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178275",
  origin: [121739.72,487541.0],
  groundHeight: 44.197,
  groundSamplePoints: [[-1.415,-2.675],[-2.352,-2.181],[-0.477,-3.17],[-1.905,-3.604]],
  groundNapM: 1.207,
  parts: [
  {
    vertices: [
      [1.09,-2.467,-0.55],
      [-2.66,-0.489,-0.55],
      [-1.093,2.483,-0.55],
      [2.657,0.504,-0.55],
      [-2.66,-0.489,2.591],
      [1.09,-2.467,2.492],
      [2.657,0.504,2.454],
      [-1.093,2.483,2.553],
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
    line: [[-2.66,-0.492],[1.09,-2.47]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.83,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.656,0.5],[-1.094,2.479]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.8,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-voorburgwal-58-amsterdam",
  name: "Oudezijds Voorburgwal 58 (Amsterdam)",
  description: "Oudezijds Voorburgwal 58 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004696?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
