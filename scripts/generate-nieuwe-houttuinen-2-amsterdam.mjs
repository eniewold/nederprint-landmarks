// Nieuwe Houttuinen 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176300",
  origin: [120978.45,488492.99],
  groundHeight: 45.264,
  groundSamplePoints: [[3.351,3.621],[4.682,2.382],[2.019,4.86],[4.066,4.39]],
  groundNapM: 2.274,
  parts: [
  {
    vertices: [
      [-0.38,4.922,-0.55],
      [4.946,-0.001,-0.55],
      [0.322,-4.986,-0.55],
      [-4.995,-0.055,-0.55],
      [4.31,0.587,-0.55],
      [-0.368,-4.346,-0.55],
      [4.31,0.587,25.492],
      [4.31,0.587,8.725],
      [-0.368,-4.346,8.682],
      [-0.368,-4.346,25.472],
      [0.322,-4.986,25.414],
      [-0.38,4.922,8.72],
      [-4.995,-0.055,8.678],
      [4.946,-0.001,25.439],
    ],
    faces: [
      [2,4,1],
      [4,2,5],
      [5,3,0],
      [4,5,0],
      [9,7,8],
      [7,9,6],
      [8,5,2],
      [8,10,9],
      [10,8,2],
      [12,0,3],
      [0,12,11],
      [12,3,5],
      [5,8,12],
      [1,13,10],
      [10,2,1],
      [7,6,13],
      [1,4,7],
      [7,13,1],
      [0,11,4],
      [7,4,11],
      [9,10,6],
      [13,6,10],
      [12,8,11],
      [7,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.097,-0.17],[0.209,-5.113]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.67,0.705],[3.86,5.42,0.65],[6.43,8.0,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.64,
    sill: false,
    ledge: 3.19,
  },
  {
    line: [[5.094,0.155],[-0.232,5.11]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.68,0.706],[3.87,5.45,0.65],[6.46,8.04,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-houttuinen-2-amsterdam",
  name: "Nieuwe Houttuinen 2 (Amsterdam)",
  description: "Nieuwe Houttuinen 2 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/08/31/TMX7316010203-001900/pano_0000_000687/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005454?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
