// Ravenwerf 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181436",
  origin: [123323.74,487402.43],
  groundHeight: 44.27,
  groundSamplePoints: [[4.781,4.818],[3.346,6.24],[6.216,3.397],[5.52,5.564]],
  groundNapM: 1.28,
  parts: [
  {
    vertices: [
      [0.961,6.711,-0.55],
      [6.701,1.027,-0.55],
      [-0.951,-6.701,-0.55],
      [-6.692,-1.016,-0.55],
      [0.961,6.711,14.083],
      [6.701,1.027,14.069],
      [-0.951,-6.701,14.082],
      [-6.692,-1.016,14.095],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,4,5],
      [5,1,0],
      [1,5,2],
      [6,2,5],
      [4,0,3],
      [3,7,4],
      [6,3,2],
      [3,6,7],
      [5,4,6],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.701,1.016],[0.961,6.702]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.64,0.608],[3.83,5.46,0.608],[6.47,8.11,0.608],[9.12,10.75,0.608],[11.76,13.39,0.608]],
    depth: 0.41,
    arch: 0,
    crown: 14.03,
    sill: false,
    ledge: 3.16,
  },
  {
    line: [[-6.693,-1.026],[-0.952,-6.711]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.64,0.608],[3.83,5.47,0.608],[6.48,8.11,0.608],[9.12,10.76,0.608],[11.77,13.4,0.608]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "ravenwerf-5-amsterdam",
  name: "Ravenwerf 5 (Amsterdam)",
  description: "Ravenwerf 5 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005360?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
