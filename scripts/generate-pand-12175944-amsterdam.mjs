// Pand 12175944 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175944",
  origin: [121110.96,488657.65],
  groundHeight: 44.411,
  groundSamplePoints: [[3.184,-0.275],[3.127,-0.932],[3.242,0.383],[4.23,-0.366]],
  groundNapM: 1.421,
  parts: [
  {
    vertices: [
      [-1.736,1.467,-0.55],
      [1.951,1.148,-0.55],
      [1.722,-1.483,-0.55],
      [-1.963,-1.162,-0.55],
      [1.951,1.148,2.751],
      [-1.736,1.467,2.262],
      [1.722,-1.483,2.86],
      [-1.963,-1.162,2.371],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.725,-1.473],[1.954,1.158]],
    margin: 0.41,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.07,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.96,-1.153],[1.725,-1.473]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.79,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175944-amsterdam",
  name: "Pand 12175944 (Amsterdam)",
  description: "Pand 12175944 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
