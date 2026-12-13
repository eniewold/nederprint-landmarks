// Binnen Bantammerstraat 27 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012183032",
  origin: [122010.02,487417.31],
  groundHeight: 44.731,
  groundSamplePoints: [[-1.892,-2.916],[-2.721,-2.358],[-1.063,-3.473],[-2.478,-3.787]],
  groundNapM: 1.741,
  parts: [
  {
    vertices: [
      [0.518,-2.907,-0.55],
      [0.379,-2.878,-0.55],
      [-0.73,2.881,-0.55],
      [2.917,0.75,-0.55],
      [1.295,1.698,-0.55],
      [-1.015,-1.906,-0.55],
      [-2.751,-0.697,-0.55],
      [2.917,0.75,10.559],
      [1.295,1.698,13.876],
      [0.518,-2.907,10.585],
      [-2.751,-0.697,10.248],
      [-1.015,-1.906,13.823],
      [0.379,-2.878,10.819],
      [-0.73,2.881,9.912],
    ],
    faces: [
      [4,3,0],
      [0,1,5],
      [4,6,2],
      [5,4,0],
      [6,4,5],
      [4,8,7],
      [7,3,4],
      [3,7,0],
      [9,0,7],
      [10,6,5],
      [5,11,10],
      [12,5,1],
      [5,12,11],
      [9,1,0],
      [1,9,12],
      [13,2,6],
      [6,10,13],
      [2,13,4],
      [8,4,13],
      [8,11,7],
      [9,7,12],
      [12,7,11],
      [8,13,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.796,-0.681],[0.519,-2.91]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.68,0.72],[3.87,5.51,0.65],[6.52,8.16,0.65],[9.17,10.81,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.45,
    sill: false,
    ledge: 3.2,
    top: {"center":2.0,"width":2.91,"peak":15.78,"eave":11.3,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-bantammerstraat-27-amsterdam",
  name: "Binnen Bantammerstraat 27 (Amsterdam)",
  description: "Binnen Bantammerstraat 27 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00631/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002939?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
