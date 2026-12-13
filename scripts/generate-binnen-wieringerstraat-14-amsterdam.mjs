// Binnen Wieringerstraat 14 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175435",
  origin: [121308.75,488103.43],
  groundHeight: 44.151,
  groundSamplePoints: [[6.331,-2.557],[6.768,-1.772],[5.894,-3.343],[7.249,-3.068]],
  groundNapM: 1.161,
  parts: [
  {
    vertices: [
      [4.279,-3.477,-0.55],
      [-6.947,0.937,-0.55],
      [-6.075,2.659,-0.55],
      [-3.308,1.571,-0.55],
      [-2.537,3.03,-0.55],
      [6.025,-0.337,-0.55],
      [-3.273,1.635,-0.55],
      [5.22,-1.786,-0.55],
      [-4.166,-0.157,-0.55],
      [-3.308,1.571,5.272],
      [-6.075,2.659,5.705],
      [-4.166,-0.157,7.199],
      [-4.166,-0.157,6.059],
      [-3.93,0.318,6.669],
      [-3.308,1.571,8.278],
      [-6.947,0.937,7.635],
      [-2.537,3.03,6.143],
      [-3.273,1.635,8.362],
      [6.025,-0.337,5.805],
      [5.22,-1.786,8.133],
      [4.279,-3.477,5.92],
    ],
    faces: [
      [7,4,5],
      [3,0,8],
      [2,8,1],
      [8,2,3],
      [4,7,6],
      [6,0,3],
      [0,6,7],
      [2,10,9],
      [9,3,2],
      [12,13,11],
      [14,9,13],
      [10,2,1],
      [1,15,10],
      [12,1,8],
      [12,11,15],
      [1,12,15],
      [16,4,6],
      [6,17,16],
      [4,16,18],
      [18,5,4],
      [5,18,7],
      [19,7,18],
      [9,6,3],
      [9,14,17],
      [6,9,17],
      [7,19,20],
      [20,0,7],
      [20,8,0],
      [8,20,12],
      [9,10,13],
      [11,13,15],
      [10,15,13],
      [16,17,19],
      [19,18,16],
      [17,20,19],
      [20,17,14],
      [20,13,12],
      [20,14,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.278,-3.472],[6.024,-0.331]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.01,0.72],[4.2,5.93,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 6.57,
    sill: false,
    ledge: 3.53,
    top: {"center":1.8,"width":2.51,"peak":8.96,"eave":6.42,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-wieringerstraat-14-amsterdam",
  name: "Binnen Wieringerstraat 14 (Amsterdam)",
  description: "Binnen Wieringerstraat 14 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02632/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002944?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
