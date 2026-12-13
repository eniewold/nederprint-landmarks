// Romeinsarmsteeg 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171299",
  origin: [120972.32,487147.06],
  groundHeight: 43.448,
  groundSamplePoints: [[0.955,7.473],[2.157,7.314],[-0.246,7.632],[1.093,8.514]],
  groundNapM: 0.458,
  parts: [
  {
    vertices: [
      [1.629,-6.429,-0.55],
      [-3.18,-5.821,-0.55],
      [-1.623,6.467,-0.55],
      [3.181,5.831,-0.55],
      [0.897,6.133,-0.55],
      [-0.526,-6.157,-0.55],
      [3.181,5.831,12.046],
      [0.897,6.133,15.755],
      [-3.18,-5.821,11.373],
      [-0.526,-6.157,15.69],
      [1.629,-6.429,12.195],
      [-1.623,6.467,11.652],
    ],
    faces: [
      [5,3,0],
      [4,5,1],
      [1,2,4],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,0],
      [10,0,6],
      [8,2,1],
      [2,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,9],
      [9,10,6],
      [7,11,8],
      [8,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.181,5.817],[-1.624,6.452]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.48,0.526],[4.56,6.51,0.526],[7.41,9.36,0.526],[10.26,12.21,0.526]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.85,
    sill: true,
    ledge: 4.0,
    top: {"center":2.42,"width":3.77,"peak":15.54,"eave":12.7,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "romeinsarmsteeg-7-amsterdam",
  name: "Romeinsarmsteeg 7 (Amsterdam)",
  description: "Romeinsarmsteeg 7 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01488/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004412?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
