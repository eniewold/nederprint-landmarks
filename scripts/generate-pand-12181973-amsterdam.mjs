// Pand 12181973 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181973",
  origin: [122075.41,486359.98],
  groundHeight: 43.919,
  groundSamplePoints: [[-0.872,2.881],[-2.246,2.464],[0.501,3.297],[-1.177,3.885]],
  groundNapM: 0.929,
  parts: [
  {
    vertices: [
      [-3.228,0.756,-0.55],
      [2.265,2.422,-0.55],
      [3.23,-0.763,-0.55],
      [-2.264,-2.428,-0.55],
      [2.265,2.422,5.544],
      [-3.228,0.756,5.572],
      [3.23,-0.763,5.626],
      [-2.264,-2.428,5.654],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[2.266,2.421],[-3.228,0.756]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.88,0.613]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.263,-2.429],[3.231,-0.764]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.95,0.613]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181973-amsterdam",
  name: "Pand 12181973 (Amsterdam)",
  description: "Pand 12181973 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
