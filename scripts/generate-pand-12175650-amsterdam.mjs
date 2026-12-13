// Pand 12175650 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175650",
  origin: [121172.21,486279.33],
  groundHeight: 43.791,
  groundSamplePoints: [[0.813,3.511],[-0.715,3.869],[2.342,3.153],[1.053,4.534]],
  groundNapM: 0.801,
  parts: [
  {
    vertices: [
      [2.552,-2.893,-0.55],
      [-3.562,-1.461,-0.55],
      [-2.551,2.926,-0.55],
      [3.562,1.492,-0.55],
      [2.613,-2.63,-0.55],
      [-3.449,-0.973,-0.55],
      [2.613,-2.63,7.532],
      [2.613,-2.63,3.463],
      [-3.449,-0.973,3.429],
      [-3.449,-0.973,7.533],
      [3.562,1.492,3.324],
      [-3.562,-1.461,7.669],
      [-2.551,2.926,3.298],
      [2.552,-2.893,7.605],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [8,9,7],
      [6,7,9],
      [3,10,4],
      [7,4,10],
      [8,5,1],
      [8,11,9],
      [11,8,1],
      [12,2,5],
      [5,8,12],
      [2,12,3],
      [10,3,12],
      [13,1,0],
      [1,13,11],
      [7,6,13],
      [0,4,7],
      [7,13,0],
      [8,7,10],
      [10,12,8],
      [9,11,6],
      [13,6,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.562,1.481],[-2.551,2.913]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.64,0.652]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.551,2.913],[-3.562,-1.473]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.65,0.72]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175650-amsterdam",
  name: "Pand 12175650 (Amsterdam)",
  description: "Pand 12175650 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2023/01/30/TMX7316010203-002952/pano_0003_000735/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
