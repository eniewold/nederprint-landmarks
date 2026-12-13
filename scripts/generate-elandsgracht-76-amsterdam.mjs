// Elandsgracht 76 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012165428",
  origin: [120497.95,486999.04],
  groundHeight: 43.315,
  groundSamplePoints: [[-3.727,-1.754],[-2.66,-4.156],[-4.793,0.648],[-4.686,-2.18]],
  groundNapM: 0.325,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [2.1069,-4.6695,11.6435],
      [0.4232,5.8741,8.2305],
      [-2.1212,4.7433,11.6207],
      [-2.1212,4.7433,-0.55],
      [0.4232,5.8741,-0.55],
      [2.1069,-4.6695,-0.55],
      [-4.6664,3.61,8.1081],
      [-4.6664,3.61,-0.55],
      [4.5508,-3.3792,8.2809],
      [4.5508,-3.3792,-0.55],
      [-0.3743,-5.8139,8.205],
      [-0.3161,-5.9522,8.2042],
      [-0.3161,-5.9522,-0.55],
      [-0.3743,-5.8139,-0.55],
      [-0.4652,-5.861,8.0829],
      [-0.4652,-5.861,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [8,1,0],
      [5,4,9],
      [10,11,0],
      [5,12,13],
      [6,10,0],
      [5,13,7],
      [6,14,10],
      [13,15,7],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [5,9,0],
      [0,9,8],
      [9,4,8],
      [8,4,1],
      [13,12,10],
      [10,12,11],
      [12,5,11],
      [11,5,0],
      [7,15,6],
      [6,15,14],
      [15,13,14],
      [14,13,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.36,-6.011],[4.59,-3.389]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.12,0.602],[4.2,5.77,0.58],[6.67,8.23,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.87,
    sill: true,
    ledge: 3.64,
    top: {"center":2.8,"width":4.52,"peak":11.58,"eave":8.72,"form":"tuit","depth":0.17},
  },
  {
    line: [[-4.626,3.598],[-0.36,-6.011]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,4.67,0.512],[5.75,8.11,0.512]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsgracht-76-amsterdam",
  name: "Elandsgracht 76 (Amsterdam)",
  description: "Elandsgracht 76 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-31-52_00160/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002818?volgnummer=2"],
});
