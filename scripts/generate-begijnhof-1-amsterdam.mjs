// Begijnhof 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175473",
  origin: [121164.24,486958.11],
  groundHeight: 43.499,
  groundSamplePoints: [[-0.355,-3.434],[2.056,-4.028],[-2.765,-2.84],[-0.606,-4.453]],
  groundNapM: 0.509,
  parts: [
  {
    vertices: [
      [4.787,-3.321,-0.55],
      [-4.855,-0.946,-0.55],
      [-4.249,2.961,-0.55],
      [3.804,1.623,-0.55],
      [-4.552,1.004,-0.55],
      [4.263,-0.689,-0.55],
      [-4.855,-0.946,8.77],
      [4.787,-3.321,7.931],
      [4.263,-0.689,11.99],
      [-4.552,1.004,11.988],
      [-4.249,2.961,8.446],
      [3.804,1.623,8.083],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [7,1,0],
      [1,7,6],
      [5,8,7],
      [7,0,5],
      [6,4,1],
      [4,6,9],
      [10,2,4],
      [4,9,10],
      [3,11,5],
      [8,5,11],
      [2,10,11],
      [11,3,2],
      [8,9,6],
      [6,7,8],
      [9,8,10],
      [11,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.852,-0.935],[4.789,-3.311]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,2.75,0.585],[3.94,5.6,0.585],[6.61,8.26,0.585]],
    depth: 0.41,
    arch: 0,
    crown: 8.9,
    sill: false,
    ledge: 3.27,
  },
  {
    line: [[-4.246,2.972],[-4.852,-0.935]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.99,0.72],[4.18,6.08,0.65],[7.09,8.98,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[4.789,-3.311],[3.806,1.634]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.86,0.548],[4.05,5.82,0.548],[6.83,8.59,0.548]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "begijnhof-1-amsterdam",
  name: "Begijnhof 1 (Amsterdam)",
  description: "Begijnhof 1 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002499?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
