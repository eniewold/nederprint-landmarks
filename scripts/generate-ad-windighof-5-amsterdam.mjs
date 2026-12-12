// Ad Windighof 5 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247855",
  origin: [128577.54,485551.28],
  groundHeight: 44.399,
  groundSamplePoints: [[-6.324,-0.143],[0.663,-6.289]],
  groundNapM: 1.409,
  parts: [
  {
    vertices: [
      [-8.142,-4.256,-0.55],
      [3.185,8.612,-0.55],
      [8.142,4.261,-0.55],
      [-3.182,-8.623,-0.55],
      [-1.683,-6.917,-0.55],
      [-6.952,-2.904,-0.55],
      [8.142,4.261,9.456],
      [3.185,8.612,9.425],
      [-6.952,-2.904,6.274],
      [-6.952,-2.904,9.373],
      [-1.683,-6.917,6.268],
      [-1.683,-6.917,9.406],
      [-8.142,-4.256,6.27],
      [-3.182,-8.623,6.263],
    ],
    faces: [
      [5,3,0],
      [4,5,1],
      [1,2,4],
      [3,5,4],
      [1,7,2],
      [6,2,7],
      [8,1,5],
      [8,9,7],
      [1,8,7],
      [9,8,10],
      [10,11,9],
      [13,0,3],
      [0,13,12],
      [4,10,13],
      [13,3,4],
      [12,5,0],
      [5,12,8],
      [2,6,10],
      [10,4,2],
      [11,10,6],
      [13,10,8],
      [8,12,13],
      [7,9,11],
      [11,6,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-8.142,-4.252],[-3.182,-8.619]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.84,0.72],[4.03,5.59,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.23,
    sill: false,
    ledge: 3.36,
  },
];

await canalBuilding(survey, facades, {
  slug: "ad-windighof-5-amsterdam",
  name: "Ad Windighof 5",
  description: "De gevel aan de waterzijde is circa 6,61 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000584/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
