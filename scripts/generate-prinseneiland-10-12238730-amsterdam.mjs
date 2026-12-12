// Prinseneiland 10 · pand 238730 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012238730",
  origin: [121018.15,488856.05],
  groundHeight: 44.032,
  groundSamplePoints: [[11.749,0.716],[11.816,-0.456],[11.681,1.888]],
  groundNapM: 1.042,
  parts: [
  {
    vertices: [
      [10.335,-1.6,-0.55],
      [10.35,-1.714,-0.55],
      [-9.968,-2.968,-0.55],
      [-9.985,-2.714,-0.55],
      [-10.283,-2.73,-0.55],
      [-10.524,1.705,-0.55],
      [10.266,2.985,-0.55],
      [10.53,-1.589,-0.55],
      [-10.395,-0.667,-0.55],
      [10.41,0.478,-0.55],
      [10.266,2.985,5.924],
      [-10.524,1.705,5.958],
      [10.41,0.478,6.781],
      [-10.395,-0.667,6.769],
      [-9.968,-2.968,5.666],
      [10.35,-1.714,5.742],
      [-10.283,-2.73,5.787],
      [-9.985,-2.714,5.787],
      [10.335,-1.6,5.796],
      [10.53,-1.589,5.796],
    ],
    faces: [
      [0,1,2],
      [3,4,8],
      [9,5,6],
      [9,7,0],
      [0,2,3],
      [5,9,8],
      [3,9,0],
      [9,3,8],
      [5,11,10],
      [10,6,5],
      [6,10,9],
      [12,9,10],
      [11,5,8],
      [8,13,11],
      [14,2,1],
      [1,15,14],
      [16,8,4],
      [8,16,13],
      [3,16,4],
      [16,3,17],
      [18,0,7],
      [7,19,18],
      [9,12,19],
      [19,7,9],
      [14,3,2],
      [3,14,17],
      [0,18,15],
      [15,1,0],
      [10,11,12],
      [13,12,11],
      [17,14,18],
      [13,16,17],
      [19,12,18],
      [15,18,14],
      [13,17,12],
      [17,18,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[10.536,-1.705],[10.266,2.982]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.76,0.72],[3.95,5.42,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.06,
    sill: false,
    ledge: 3.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinseneiland-10-12238730-amsterdam",
  name: "Prinseneiland 10 · pand 238730",
  description: "De gevel aan de waterzijde is circa 4,69 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000187/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
