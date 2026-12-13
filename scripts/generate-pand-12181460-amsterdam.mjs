// Pand 12181460 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181460",
  origin: [122771.99,486208.95],
  groundHeight: 43.181,
  groundSamplePoints: [[1.006,-3.116],[2.549,-2.634],[-0.537,-3.598],[1.319,-4.118]],
  groundNapM: 0.191,
  parts: [
  {
    vertices: [
      [3.686,-0.865,-0.55],
      [-2.484,-2.792,-0.55],
      [-3.635,0.896,-0.55],
      [2.393,2.782,-0.55],
      [-2.484,-2.792,2.627],
      [3.686,-0.865,2.608],
      [2.393,2.782,3.093],
      [-3.635,0.896,3.11],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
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
    line: [[-2.482,-2.791],[3.689,-0.864]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.0,0.663]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.395,2.783],[-3.633,0.896]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.38,0.654]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181460-amsterdam",
  name: "Pand 12181460 (Amsterdam)",
  description: "Pand 12181460 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
