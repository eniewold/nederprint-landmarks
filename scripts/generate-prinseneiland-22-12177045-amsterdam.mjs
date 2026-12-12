// Prinseneiland 22 · pand 177045 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177045",
  origin: [120904.41,488717.89],
  groundHeight: 43.898,
  groundSamplePoints: [[-3.806,4.216],[-4.365,-3.515]],
  groundNapM: 0.908,
  courts: 0,
  voids: "Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 8 m².",
  parts: [
  {
    vertices: [
      [-8.337,-1.817,-0.55],
      [-8.005,3.224,-0.55],
      [6.428,1.987,-0.55],
      [5.965,-3.041,-0.55],
      [6.235,-0.093,-0.55],
      [-8.147,1.076,-0.55],
      [-8.005,3.224,5.045],
      [-8.147,1.076,5.583],
      [5.965,-3.041,5.079],
      [6.235,-0.093,5.57],
      [-8.337,-1.817,5.102],
      [6.428,1.987,5.048],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [6,1,5],
      [5,7,6],
      [4,9,8],
      [8,3,4],
      [8,0,3],
      [0,8,10],
      [10,5,0],
      [5,10,7],
      [2,11,4],
      [9,4,11],
      [1,6,2],
      [11,2,6],
      [10,8,9],
      [9,7,10],
      [7,9,11],
      [11,6,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-8.006,3.221],[-8.337,-1.82]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.3,0.72],[3.41,4.51,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.15,
    sill: false,
    ledge: 2.82,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinseneiland-22-12177045-amsterdam",
  name: "Prinseneiland 22 · pand 177045",
  description: "De gevel aan de waterzijde is circa 5,05 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000235/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
