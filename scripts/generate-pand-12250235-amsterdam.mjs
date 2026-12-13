// Pand 12250235 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012250235",
  origin: [120920.58,486369.89],
  groundHeight: 43.862,
  groundSamplePoints: [[-2.087,-1.914],[-1.042,-3.054],[-3.133,-0.774],[-2.861,-2.624]],
  groundNapM: 0.872,
  parts: [
  {
    vertices: [
      [-3.184,1.273,-0.55],
      [-0.997,3.28,-0.55],
      [3.188,-1.281,-0.55],
      [0.998,-3.289,-0.55],
      [-0.997,3.28,2.894],
      [-3.184,1.273,2.805],
      [3.188,-1.281,2.914],
      [0.998,-3.289,2.826],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.184,1.279],[0.999,-3.282]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.14,0.646]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.188,-1.274],[-0.996,3.287]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.21,0.646]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12250235-amsterdam",
  name: "Pand 12250235 (Amsterdam)",
  description: "Pand 12250235 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
