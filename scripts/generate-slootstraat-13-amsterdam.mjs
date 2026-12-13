// Slootstraat 1–3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174811",
  origin: [120445.6,487768.27],
  groundHeight: 43.854,
  groundSamplePoints: [[-3.881,-1.422],[-4.307,-0.283],[-3.456,-2.562],[-4.865,-1.789]],
  groundNapM: 0.864,
  parts: [
  {
    vertices: [
      [-3.464,1.318,-0.55],
      [1.976,3.13,-0.55],
      [3.359,-1.279,-0.55],
      [-1.762,-3.239,-0.55],
      [2.638,1.021,-0.55],
      [-2.692,-0.748,-0.55],
      [1.976,3.13,11.518],
      [-3.464,1.318,11.537],
      [-2.692,-0.748,12.954],
      [3.359,-1.279,11.451],
      [2.638,1.021,12.94],
      [-1.762,-3.239,11.311],
    ],
    faces: [
      [5,1,4],
      [5,2,3],
      [1,5,0],
      [2,5,4],
      [0,7,6],
      [6,1,0],
      [7,0,5],
      [5,8,7],
      [4,10,9],
      [9,2,4],
      [1,6,4],
      [10,4,6],
      [11,5,3],
      [5,11,8],
      [11,3,2],
      [2,9,11],
      [7,8,6],
      [10,6,8],
      [10,8,9],
      [11,9,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.973,3.141],[-3.467,1.329]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.77,0.613],[3.96,5.69,0.613],[6.7,8.43,0.613],[9.44,11.18,0.613]],
    depth: 0.41,
    arch: 0,
    crown: 11.82,
    sill: false,
    ledge: 3.29,
  },
  {
    line: [[-3.467,1.329],[-1.766,-3.229]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.77,0.528],[3.96,5.69,0.528],[6.7,8.43,0.528],[9.44,11.18,0.528]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "slootstraat-13-amsterdam",
  name: "Slootstraat 1–3 (Amsterdam)",
  description: "Slootstraat 1–3 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004953?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
