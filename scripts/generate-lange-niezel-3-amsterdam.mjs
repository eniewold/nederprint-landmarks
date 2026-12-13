// Lange Niezel 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178288",
  origin: [121708.08,487591.74],
  groundHeight: 44.688,
  groundSamplePoints: [[-2.613,-4.672],[-1.728,-5.232],[-3.498,-4.112],[-3.174,-5.559]],
  groundNapM: 1.698,
  parts: [
  {
    vertices: [
      [0.331,4.633,-0.55],
      [3.572,2.68,-0.55],
      [0.009,-4.39,-0.55],
      [-1.489,-3.568,-0.55],
      [-1.567,-3.717,-0.55],
      [-3.661,-2.408,-0.55],
      [2.195,3.51,-0.55],
      [2.195,3.51,10.964],
      [0.331,4.633,8.378],
      [3.572,2.68,8.539],
      [-3.661,-2.408,7.922],
      [-1.567,-3.717,10.853],
      [-1.489,-3.568,10.855],
      [0.009,-4.39,8.274],
    ],
    faces: [
      [5,0,6],
      [3,1,2],
      [3,4,5],
      [1,3,6],
      [3,5,6],
      [0,8,6],
      [7,6,8],
      [6,7,9],
      [9,1,6],
      [10,5,4],
      [4,11,10],
      [3,12,11],
      [11,4,3],
      [13,3,2],
      [3,13,12],
      [1,9,13],
      [13,2,1],
      [10,0,5],
      [0,10,8],
      [13,9,12],
      [7,12,9],
      [10,7,8],
      [12,10,11],
      [7,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.661,-2.411],[-0.121,-4.651]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.15,0.72],[4.23,5.82,0.58],[6.72,8.3,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.94,
    sill: true,
    ledge: 3.67,
  },
  {
    line: [[3.571,2.676],[0.331,4.63]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.31,0.72],[4.39,6.09,0.58],[6.99,8.68,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lange-niezel-3-amsterdam",
  name: "Lange Niezel 3 (Amsterdam)",
  description: "Lange Niezel 3 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/03/08/TMX7316010203-002031/pano_0000_000453/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004171?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
