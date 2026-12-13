// Pand 12168700 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168700",
  origin: [120626.1,487545.01],
  groundHeight: 43.574,
  groundSamplePoints: [[-3.434,-1.278],[-2.505,-3.781],[-4.363,1.225],[-4.419,-1.643]],
  groundNapM: 0.584,
  parts: [
  {
    vertices: [
      [4.02,-4.2,-0.55],
      [-0.31,-5.807,-0.55],
      [-4.024,4.205,-0.55],
      [0.308,5.812,-0.55],
      [-0.31,-5.807,2.809],
      [4.02,-4.2,2.745],
      [0.308,5.812,2.693],
      [-4.024,4.205,2.756],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,7],
      [6,7,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.026,4.198],[-0.311,-5.814]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.08,0.52]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.306,5.804],[-4.026,4.198]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.03,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12168700-amsterdam",
  name: "Pand 12168700 (Amsterdam)",
  description: "Pand 12168700 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
