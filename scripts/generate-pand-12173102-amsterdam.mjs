// Pand 12173102 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173102",
  origin: [120809.8,488990.03],
  groundHeight: 44.792,
  groundSamplePoints: [[0.904,2.384],[1.792,2.068],[0.016,2.7],[1.256,3.373]],
  groundNapM: 1.802,
  parts: [
  {
    vertices: [
      [-1.325,1.747,-0.55],
      [2.227,0.483,-0.55],
      [1.324,-1.742,-0.55],
      [-2.21,-0.483,-0.55],
      [2.227,0.483,2.384],
      [-1.325,1.747,2.43],
      [1.324,-1.742,2.436],
      [-2.21,-0.483,2.481],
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
    line: [[2.227,0.48],[-1.325,1.744]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.73,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.21,-0.487],[1.323,-1.745]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.76,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12173102-amsterdam",
  name: "Pand 12173102 (Amsterdam)",
  description: "Pand 12173102 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
