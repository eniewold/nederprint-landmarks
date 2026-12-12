// Prinseneiland 10 · pand 176899 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176899",
  origin: [121014.91,488836.38],
  groundHeight: 44.044,
  groundSamplePoints: [[9.933,-0.634],[10.097,1.966],[9.77,-3.235],[10.981,-0.7]],
  groundNapM: 1.054,
  parts: [
  {
    vertices: [
      [-9.095,-4.629,-0.55],
      [-8.155,5.896,-0.55],
      [8.913,4.654,-0.55],
      [8.904,4.535,-0.55],
      [9.015,4.527,-0.55],
      [8.258,-5.748,-0.55],
      [8.14,-5.738,-0.55],
      [8.131,-5.858,-0.55],
      [9.018,4.454,-0.55],
      [8.601,-1.155,-0.55],
      [-8.629,0.582,-0.55],
      [-8.629,0.582,7.835],
      [-9.095,-4.629,6.857],
      [-8.155,5.896,6.969],
      [8.131,-5.858,6.877],
      [8.14,-5.738,6.9],
      [8.258,-5.748,6.9],
      [8.601,-1.155,7.761],
      [8.904,4.535,6.837],
      [8.913,4.654,6.818],
      [9.015,4.527,6.836],
      [9.018,4.454,6.848],
    ],
    faces: [
      [3,8,9],
      [9,5,6],
      [6,7,0],
      [3,1,2],
      [8,3,4],
      [10,6,0],
      [1,3,10],
      [6,10,9],
      [9,10,3],
      [12,10,0],
      [10,12,11],
      [13,1,10],
      [10,11,13],
      [12,0,7],
      [7,14,12],
      [6,15,14],
      [14,7,6],
      [15,6,5],
      [5,16,15],
      [9,17,16],
      [16,5,9],
      [2,19,3],
      [18,3,19],
      [1,13,19],
      [19,2,1],
      [3,18,20],
      [20,4,3],
      [8,21,9],
      [17,9,21],
      [4,20,8],
      [21,8,20],
      [15,16,17],
      [12,14,15],
      [17,11,15],
      [12,15,11],
      [11,17,18],
      [19,13,18],
      [21,20,18],
      [11,18,13],
      [21,18,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.259,-5.75],[8.913,4.651]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,3.23,0.72],[4.42,6.36,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.0,
    sill: false,
    ledge: 3.75,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinseneiland-10-12176899-amsterdam",
  name: "Prinseneiland 10 · pand 176899",
  description: "De gevel aan de waterzijde is circa 10,42 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000189/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
