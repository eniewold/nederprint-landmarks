// Lange Leidsedwarsstraat 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173764",
  origin: [120591.41,486534.75],
  groundHeight: 43.871,
  groundSamplePoints: [[2.965,2.817],[2.393,3.465],[3.537,2.169],[3.752,3.512]],
  groundNapM: 0.881,
  parts: [
  {
    vertices: [
      [-1.089,-3.377,-0.55],
      [-2.915,-0.401,-0.55],
      [0.809,3.215,-0.55],
      [3.097,0.625,-0.55],
      [-2.915,-0.401,4.901],
      [-1.089,-3.377,4.799],
      [3.097,0.625,4.631],
      [0.809,3.215,4.752],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [6,0,3],
      [0,6,5],
      [1,4,7],
      [7,2,1],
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
    line: [[3.097,0.628],[0.809,3.219]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.0,0.72]],
    depth: 0.41,
    arch: 0,
    crown: 4.64,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lange-leidsedwarsstraat-2-amsterdam",
  name: "Lange Leidsedwarsstraat 2 (Amsterdam)",
  description: "Lange Leidsedwarsstraat 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001974/pano_0000_000949/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004170?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
