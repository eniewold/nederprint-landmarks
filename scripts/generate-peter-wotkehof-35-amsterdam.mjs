// Peter Wotkehof 35 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239023",
  origin: [128320.83,485704.98],
  groundHeight: 43.238,
  groundSamplePoints: [[-1.163,4.345],[4.464,-0.591]],
  groundNapM: 0.248,
  parts: [
  {
    vertices: [
      [-1.492,-5.348,-0.55],
      [-5.093,-2.192,-0.55],
      [1.501,5.331,-0.55],
      [5.096,2.175,-0.55],
      [-0.182,-3.853,-0.55],
      [-3.611,-0.501,-0.55],
      [-3.611,-0.501,10.694],
      [-3.611,-0.501,7.463],
      [-0.182,-3.853,7.778],
      [-0.182,-3.853,10.718],
      [-5.093,-2.192,7.658],
      [1.501,5.331,10.586],
      [5.096,2.175,10.58],
      [-1.492,-5.348,7.95],
    ],
    faces: [
      [1,4,0],
      [4,1,5],
      [5,2,3],
      [4,5,3],
      [6,7,8],
      [8,9,6],
      [7,5,1],
      [1,10,7],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [2,11,3],
      [12,3,11],
      [3,12,8],
      [8,4,3],
      [9,8,12],
      [10,1,0],
      [0,13,10],
      [4,8,0],
      [13,0,8],
      [11,6,12],
      [9,12,6],
      [7,10,8],
      [13,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.095,2.179],[1.5,5.336]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.3,0.72],[4.49,6.7,0.65],[7.71,9.91,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.55,
    sill: false,
    ledge: 3.82,
  },
];

await canalBuilding(survey, facades, {
  slug: "peter-wotkehof-35-amsterdam",
  name: "Peter Wotkehof 35",
  description: "De gevel aan de waterzijde is circa 4,78 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000555/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
