// Goudsbloemstraat 37 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177565",
  origin: [120873.83,488229.23],
  groundHeight: 43.569,
  groundSamplePoints: [[-1.695,7.192],[-2.998,6.886],[-0.392,7.499],[-1.936,8.214]],
  groundNapM: 0.579,
  parts: [
  {
    vertices: [
      [-3.993,5.276,-0.55],
      [1.22,6.502,-0.55],
      [3.506,-3.246,-0.55],
      [3.991,-5.258,-0.55],
      [-1.192,-6.509,-0.55],
      [-3.838,4.626,-0.55],
      [1.575,4.988,-0.55],
      [1.22,6.502,8.596],
      [-3.993,5.276,9.246],
      [-3.838,4.626,9.037],
      [-1.192,-6.509,11.161],
      [3.991,-5.258,11.163],
      [3.506,-3.246,11.157],
      [1.575,4.988,8.11],
      [1.575,4.988,11.134],
      [-3.838,4.626,11.129],
    ],
    faces: [
      [2,4,5],
      [5,0,1],
      [4,2,3],
      [5,1,6],
      [6,2,5],
      [0,8,7],
      [7,1,0],
      [9,0,5],
      [0,9,8],
      [10,4,3],
      [3,11,10],
      [2,12,3],
      [11,3,12],
      [13,14,12],
      [2,6,13],
      [13,12,2],
      [1,7,13],
      [13,6,1],
      [9,5,4],
      [9,10,15],
      [10,9,4],
      [9,15,14],
      [14,13,9],
      [7,8,9],
      [9,13,7],
      [10,11,12],
      [14,15,12],
      [10,12,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.22,6.491],[-3.992,5.265]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.65,0.58],[3.84,5.4,0.58],[6.41,7.96,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.6,
    sill: false,
    ledge: 3.17,
  },
  {
    line: [[-1.192,-6.521],[3.992,-5.269]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.6,0.578],[3.79,5.35,0.578],[6.36,7.91,0.578],[8.92,10.48,0.578]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "goudsbloemstraat-37-amsterdam",
  name: "Goudsbloemstraat 37 (Amsterdam)",
  description: "Goudsbloemstraat 37 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01496/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003730?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
