// Pand 12183083 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012183083",
  origin: [122221.52,486231.32],
  groundHeight: 43.922,
  groundSamplePoints: [[0.815,-2.601],[2.913,-1.942],[-1.283,-3.259],[1.129,-3.602]],
  groundNapM: 0.932,
  parts: [
  {
    vertices: [
      [-4.612,0.003,-0.55],
      [3.789,2.64,-0.55],
      [4.604,0.008,-0.55],
      [-3.788,-2.628,-0.55],
      [3.789,2.64,2.422],
      [-4.612,0.003,2.435],
      [4.604,0.008,2.515],
      [-3.788,-2.628,2.528],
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
    line: [[-3.786,-2.63],[4.607,0.005]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,1.83,0.525]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.791,2.638],[-4.61,0.0]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,1.76,0.526]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12183083-amsterdam",
  name: "Pand 12183083 (Amsterdam)",
  description: "Pand 12183083 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
