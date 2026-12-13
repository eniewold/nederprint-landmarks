// Prinseneiland 25–27 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176912",
  origin: [120992.36,488835.07],
  groundHeight: 44.32,
  groundSamplePoints: [[9.138,-0.854],[9.24,0.337],[9.036,-2.045],[10.184,-0.944]],
  groundNapM: 1.33,
  parts: [
  {
    vertices: [
      [7.966,1.283,-0.55],
      [7.59,-3.119,-0.55],
      [-7.501,-2.009,-0.55],
      [-7.462,3.396,-0.55],
      [7.898,1.657,-0.55],
      [7.851,1.298,-0.55],
      [7.772,-0.982,-0.55],
      [-7.484,0.416,-0.55],
      [-7.501,-2.009,9.266],
      [7.59,-3.119,9.223],
      [-7.484,0.416,13.719],
      [7.898,1.657,13.175],
      [-7.462,3.396,13.728],
      [7.851,1.298,13.176],
      [7.772,-0.982,13.171],
      [7.966,1.283,13.172],
    ],
    faces: [
      [5,0,6],
      [6,1,2],
      [5,3,4],
      [7,6,2],
      [3,5,7],
      [6,7,5],
      [9,2,1],
      [2,9,8],
      [8,7,2],
      [7,8,10],
      [3,12,11],
      [11,4,3],
      [10,3,7],
      [3,10,12],
      [4,11,5],
      [13,5,11],
      [6,14,9],
      [9,1,6],
      [0,15,14],
      [14,6,0],
      [5,13,15],
      [15,0,5],
      [9,14,10],
      [10,8,9],
      [10,14,13],
      [11,12,13],
      [15,13,14],
      [10,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.589,-3.121],[7.997,1.643]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.02,0.518],[5.1,7.28,0.518],[8.18,10.36,0.518]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.0,
    sill: true,
    ledge: 4.54,
    top: {"center":2.39,"width":3.7,"peak":13.39,"eave":10.85,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "prinseneiland-2527-amsterdam",
  name: "Prinseneiland 25–27 (Amsterdam)",
  description: "Prinseneiland 25–27 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00662/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004579?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
