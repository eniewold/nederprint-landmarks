// Binnen Bantammerstraat 20 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181780",
  origin: [121980.75,487423.6],
  groundHeight: 44.82,
  groundSamplePoints: [[2.363,2.922],[3.135,2.377],[1.59,3.467],[2.968,3.78]],
  groundNapM: 1.83,
  parts: [
  {
    vertices: [
      [0.038,2.913,-0.55],
      [3.13,0.732,-0.55],
      [-0.195,-3.008,-0.55],
      [-3.046,-0.559,-0.55],
      [1.649,1.776,-0.55],
      [-1.451,-1.929,-0.55],
      [-1.451,-1.929,11.77],
      [-0.195,-3.008,9.468],
      [0.038,2.913,9.006],
      [-3.046,-0.559,8.99],
      [3.13,0.732,9.081],
      [1.649,1.776,11.596],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [5,4,2],
      [4,5,0],
      [7,5,2],
      [5,7,6],
      [9,0,3],
      [0,9,8],
      [9,3,5],
      [5,6,9],
      [1,10,2],
      [7,2,10],
      [4,11,10],
      [10,1,4],
      [0,8,4],
      [11,4,8],
      [6,7,10],
      [10,11,6],
      [9,6,8],
      [11,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.13,0.729],[0.039,2.909]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.49,0.72],[4.57,6.38,0.58],[7.28,9.1,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.74,
    sill: true,
    ledge: 4.01,
    top: {"center":1.89,"width":2.7,"peak":15.32,"eave":9.59,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-bantammerstraat-20-amsterdam",
  name: "Binnen Bantammerstraat 20 (Amsterdam)",
  description: "Binnen Bantammerstraat 20 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00625/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002939?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
