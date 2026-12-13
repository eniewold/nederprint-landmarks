// Verversstraat 101 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171376",
  origin: [121747.44,486879.5],
  groundHeight: 43.849,
  groundSamplePoints: [[-2.012,-2.91],[-0.372,-4.037],[-2.607,-3.775],[-4.248,-2.648]],
  groundNapM: 0.859,
  parts: [
  {
    vertices: [
      [-2.078,4.043,-0.55],
      [4.541,-0.448,-0.55],
      [2.036,-4.065,-0.55],
      [-4.529,0.446,-0.55],
      [4.541,-0.448,8.02],
      [-2.078,4.043,8.021],
      [2.036,-4.065,7.993],
      [-4.529,0.446,7.994],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[-4.53,0.458],[2.034,-4.052]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.44,0.602],[3.63,4.97,0.602],[5.98,7.32,0.602]],
    depth: 0.41,
    arch: 0,
    crown: 7.96,
    sill: false,
    ledge: 2.96,
  },
  {
    line: [[-2.08,4.056],[-4.53,0.458]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.44,0.72],[3.63,4.97,0.65],[5.98,7.32,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "verversstraat-101-amsterdam",
  name: "Verversstraat 101 (Amsterdam)",
  description: "Verversstraat 101 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005281?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
