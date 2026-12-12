// Brouwersgracht 31 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179757",
  origin: [121231.13,488034.87],
  groundHeight: 44.009,
  groundSamplePoints: [[1.743,3.517],[2.742,3.095],[0.745,3.94],[2.152,4.484]],
  groundNapM: 1.019,
  parts: [
  {
    vertices: [
      [-0.779,3.114,-0.55],
      [3.217,1.423,-0.55],
      [0.602,-3.287,-0.55],
      [-3.148,-1.237,-0.55],
      [-1.482,-2.148,-0.55],
      [1.109,2.315,-0.55],
      [1.109,2.315,14.298],
      [-0.779,3.114,11.44],
      [3.217,1.423,11.493],
      [-3.148,-1.237,11.517],
      [-1.482,-2.148,14.182],
      [0.602,-3.287,11.244],
    ],
    faces: [
      [0,4,3],
      [4,0,5],
      [5,1,2],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [7,0,3],
      [3,9,7],
      [9,3,4],
      [4,10,9],
      [1,8,11],
      [11,2,1],
      [11,4,2],
      [4,11,10],
      [9,6,7],
      [6,9,10],
      [11,8,10],
      [6,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.215,1.429],[-0.78,3.119]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.56,0.72],[4.64,6.44,0.58],[7.16,8.96,0.58],[9.6,11.4,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 12.2,
    sill: true,
    ledge: 3.8,
  },
];

await canalBuilding(survey, facades, {
  slug: "brouwersgracht-31-amsterdam",
  name: "Brouwersgracht 31",
  description: "De gevel aan de waterzijde is circa 4,34 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2023/01/16/TMX7316010203-002936/pano_0008_000015/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
