// Korte Leidsedwarsstraat 197 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177056",
  origin: [120864.52,486179.06],
  groundHeight: 43.892,
  groundSamplePoints: [[-4.308,-3.724],[-3.64,-4.537],[-4.976,-2.911],[-5.119,-4.39]],
  groundNapM: 0.902,
  parts: [
  {
    vertices: [
      [-1.93,-4.5,-0.55],
      [-4.601,-1.247,-0.55],
      [1.934,4.455,-0.55],
      [4.634,1.314,-0.55],
      [3.157,3.033,-0.55],
      [-3.325,-2.801,-0.55],
      [3.157,3.033,11.513],
      [1.934,4.455,8.581],
      [4.634,1.314,7.991],
      [-4.601,-1.247,8.45],
      [-3.325,-2.801,11.59],
      [-1.93,-4.5,8.177],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [5,1,4],
      [3,5,4],
      [2,7,4],
      [6,4,7],
      [4,6,8],
      [8,3,4],
      [9,1,5],
      [5,10,9],
      [8,0,3],
      [0,8,11],
      [1,9,2],
      [7,2,9],
      [11,5,0],
      [5,11,10],
      [10,6,7],
      [7,9,10],
      [6,11,8],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.6,-1.241],[-1.929,-4.494]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.28,0.72],[4.36,6.03,0.58],[6.93,8.61,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.25,
    sill: true,
    ledge: 3.8,
  },
  {
    line: [[4.635,1.32],[1.934,4.462]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.31,0.72],[4.39,6.09,0.58],[6.99,8.69,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-leidsedwarsstraat-197-amsterdam",
  name: "Korte Leidsedwarsstraat 197 (Amsterdam)",
  description: "Korte Leidsedwarsstraat 197 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01527/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004079?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
