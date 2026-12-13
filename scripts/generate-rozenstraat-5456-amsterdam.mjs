// Rozenstraat 54–56 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168641",
  origin: [120565.62,487357.27],
  groundHeight: 43.455,
  groundSamplePoints: [[2.793,-6.829],[-0.68,-8.238],[6.266,-5.421],[3.188,-7.802]],
  groundNapM: 0.465,
  parts: [
  {
    vertices: [
      [-8.3,0.664,-0.55],
      [-1.63,6.512,-0.55],
      [5.333,5.816,-0.55],
      [4.677,7.252,-0.55],
      [4.939,7.358,-0.55],
      [9.233,-2.774,-0.55],
      [-4.66,-8.409,-0.55],
      [-4.66,-8.409,11.223],
      [9.233,-2.774,11.19],
      [5.333,5.816,11.208],
      [-1.63,6.512,11.227],
      [4.677,7.252,11.211],
      [4.939,7.358,11.21],
      [-8.3,0.664,11.241],
    ],
    faces: [
      [5,1,2],
      [2,3,4],
      [1,6,0],
      [2,4,5],
      [6,1,5],
      [8,6,5],
      [6,8,7],
      [1,10,9],
      [9,2,1],
      [9,3,2],
      [3,9,11],
      [4,12,8],
      [8,5,4],
      [3,11,12],
      [12,4,3],
      [7,0,6],
      [0,7,13],
      [0,13,10],
      [10,1,0],
      [12,11,9],
      [13,7,10],
      [9,10,8],
      [8,12,9],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.661,-8.396],[9.232,-2.761]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.61,0.667],[3.8,5.36,0.65],[6.37,7.94,0.65],[8.95,10.52,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.16,
    sill: false,
    ledge: 3.13,
  },
  {
    line: [[-1.63,6.512],[-8.3,0.664]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.61,0.647],[3.8,5.38,0.647],[6.39,7.96,0.647],[8.97,10.55,0.647]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozenstraat-5456-amsterdam",
  name: "Rozenstraat 54–56 (Amsterdam)",
  description: "Rozenstraat 54–56 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01224/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004425?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
