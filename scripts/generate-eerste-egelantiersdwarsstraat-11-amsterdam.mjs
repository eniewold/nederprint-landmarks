// Eerste Egelantiersdwarsstraat 11 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169450",
  origin: [120753.49,487788.32],
  groundHeight: 43.388,
  groundSamplePoints: [[-6.37,-2.041],[-6.069,-2.903],[-6.672,-1.179],[-7.361,-2.387]],
  groundNapM: 0.398,
  parts: [
  {
    vertices: [
      [-4.492,-3.312,-0.55],
      [-5.697,0.136,-0.55],
      [-0.25,2.087,-0.55],
      [0.054,1.188,-0.55],
      [5.584,3.064,-0.55],
      [6.422,0.591,-0.55],
      [4.135,2.572,-0.55],
      [4.922,0.055,-0.55],
      [-5.697,0.136,11.716],
      [-4.492,-3.312,11.674],
      [5.584,3.064,5.544],
      [4.135,2.572,5.74],
      [6.422,0.591,5.572],
      [4.922,0.055,5.776],
      [0.054,1.188,11.644],
      [-0.25,2.087,11.655],
      [4.135,2.572,11.597],
      [4.922,0.055,11.568],
    ],
    faces: [
      [3,1,2],
      [6,4,5],
      [1,3,0],
      [7,6,5],
      [7,0,3],
      [6,7,3],
      [9,1,0],
      [1,9,8],
      [6,11,10],
      [10,4,6],
      [4,10,5],
      [12,5,10],
      [12,7,5],
      [7,12,13],
      [2,15,14],
      [14,3,2],
      [3,14,11],
      [11,6,3],
      [16,11,14],
      [1,8,15],
      [15,2,1],
      [13,0,7],
      [13,17,9],
      [0,13,9],
      [11,16,13],
      [17,13,16],
      [8,9,14],
      [14,15,8],
      [17,16,14],
      [17,14,9],
      [12,10,11],
      [11,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.699,0.129],[-4.493,-3.319]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.95,0.72],[5.14,7.7,0.65],[8.71,11.28,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.64,
    sill: false,
    ledge: 4.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-egelantiersdwarsstraat-11-amsterdam",
  name: "Eerste Egelantiersdwarsstraat 11 (Amsterdam)",
  description: "Eerste Egelantiersdwarsstraat 11 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_01232/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002539?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
