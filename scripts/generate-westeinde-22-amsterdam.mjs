// Westeinde 22 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171714",
  origin: [121719.54,485748.41],
  groundHeight: 43.272,
  groundSamplePoints: [[-8.263,-2.181],[-7.884,-3.598],[-8.643,-0.763],[-9.278,-2.452]],
  groundNapM: 0.282,
  parts: [
  {
    vertices: [
      [7.729,-0.96,-0.55],
      [-6.199,-4.679,-0.55],
      [-7.718,0.993,-0.55],
      [6.283,4.62,-0.55],
      [-6.199,-4.679,18.301],
      [7.729,-0.96,18.073],
      [6.283,4.62,18.063],
      [-7.718,0.993,18.291],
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
    line: [[7.729,-0.949],[6.283,4.632]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.0,0.615],[5.08,7.48,0.58],[8.38,10.79,0.58],[11.69,14.09,0.58],[14.99,17.39,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 18.03,
    sill: true,
    ledge: 4.52,
  },
  {
    line: [[-7.719,1.004],[-6.2,-4.667]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.06,0.623],[5.14,7.58,0.58],[8.48,10.92,0.58],[11.82,14.27,0.58],[15.17,17.61,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "westeinde-22-amsterdam",
  name: "Westeinde 22 (Amsterdam)",
  description: "Westeinde 22 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004847?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
