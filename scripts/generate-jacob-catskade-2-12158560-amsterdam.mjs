// Jacob Catskade 2 · pand 158560 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158560",
  origin: [120376.99,488368.54],
  groundHeight: 44.702,
  groundSamplePoints: [[2.871,-6.378],[1.25,-7.003],[4.493,-5.754],[3.249,-7.358]],
  groundNapM: 1.712,
  parts: [
  {
    vertices: [
      [5.63,-3.868,-0.55],
      [-0.857,-6.366,-0.55],
      [-5.989,5.179,-0.55],
      [-2.106,6.625,-0.55],
      [6.139,-1.409,-0.55],
      [-2.956,6.308,-0.55],
      [5.916,-2.484,-0.55],
      [-1.328,-5.307,-0.55],
      [5.63,-3.868,14.259],
      [5.916,-2.484,15.93],
      [-1.328,-5.307,16.089],
      [-0.857,-6.366,14.442],
      [-5.989,5.179,16.184],
      [-2.956,6.308,16.17],
      [5.916,-2.484,16.056],
      [5.848,-2.416,16.057],
      [6.139,-1.409,14.423],
      [-2.106,6.625,14.701],
    ],
    faces: [
      [7,3,4],
      [7,0,1],
      [5,7,2],
      [3,7,5],
      [0,7,6],
      [6,7,4],
      [6,9,8],
      [8,0,6],
      [11,7,1],
      [7,11,10],
      [10,2,7],
      [2,10,12],
      [8,1,0],
      [1,8,11],
      [2,12,13],
      [13,5,2],
      [9,14,15],
      [4,16,6],
      [9,6,16],
      [14,9,16],
      [3,17,16],
      [16,4,3],
      [5,13,17],
      [17,3,5],
      [11,15,10],
      [15,11,8],
      [15,8,9],
      [12,10,13],
      [15,13,10],
      [14,16,15],
      [13,15,16],
      [17,13,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.857,-6.367],[5.63,-3.87]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,4.14,0.72],[5.22,7.67,0.58],[8.57,11.01,0.58],[11.91,14.36,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.0,
    sill: true,
    ledge: 4.66,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-2-12158560-amsterdam",
  name: "Jacob Catskade 2 · pand 158560",
  description: "De gevel aan de waterzijde is circa 6,95 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/05/02/TMX7316010203-002554/pano_0000_006707/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
