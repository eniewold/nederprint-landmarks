// Pand 12175647 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175647",
  origin: [121224.68,486267.65],
  groundHeight: 43.736,
  groundSamplePoints: [[0.737,3.298],[-0.621,3.6],[2.096,2.996],[0.965,4.323]],
  groundNapM: 0.746,
  parts: [
  {
    vertices: [
      [-2.272,2.596,-0.55],
      [3.162,1.389,-0.55],
      [2.282,-2.575,-0.55],
      [-3.184,-1.359,-0.55],
      [3.162,1.389,3.158],
      [-2.272,2.596,3.279],
      [2.282,-2.575,3.414],
      [-3.184,-1.359,3.536],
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
    line: [[3.162,1.376],[-2.273,2.584]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.54,0.599]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.281,-2.587],[3.162,1.376]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.55,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175647-amsterdam",
  name: "Pand 12175647 (Amsterdam)",
  description: "Pand 12175647 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
