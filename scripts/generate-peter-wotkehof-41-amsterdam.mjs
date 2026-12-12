// Peter Wotkehof 41 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239025",
  origin: [128331.73,485695.42],
  groundHeight: 44.374,
  groundSamplePoints: [[4.541,-0.667],[5.33,-1.36]],
  groundNapM: 1.384,
  parts: [
  {
    vertices: [
      [-1.41,-5.411,-0.55],
      [-5.172,-2.114,-0.55],
      [1.408,5.399,-0.55],
      [5.171,2.094,-0.55],
      [-3.556,-0.27,-0.55],
      [0.168,-3.611,-0.55],
      [-1.803,-5.066,-0.55],
      [1.408,5.399,9.452],
      [-3.556,-0.27,6.868],
      [-3.556,-0.27,9.333],
      [-1.615,-2.011,6.564],
      [-1.615,-2.011,7.167],
      [-1.615,-2.011,9.234],
      [-5.172,-2.114,6.718],
      [5.171,2.094,9.263],
      [0.168,-3.611,9.144],
      [0.168,-3.611,7.262],
      [-1.41,-5.411,7.091],
      [-1.803,-5.066,6.2],
      [-1.803,-5.066,7.07],
    ],
    faces: [
      [4,2,3],
      [5,0,6],
      [6,1,4],
      [4,3,5],
      [5,6,4],
      [8,2,4],
      [8,9,7],
      [2,8,7],
      [11,8,10],
      [11,12,9],
      [8,11,9],
      [13,4,1],
      [4,13,8],
      [2,7,14],
      [14,3,2],
      [3,14,16],
      [16,5,3],
      [15,16,14],
      [5,16,17],
      [17,0,5],
      [18,1,6],
      [1,18,13],
      [18,6,0],
      [18,17,19],
      [17,18,0],
      [19,10,18],
      [10,19,11],
      [12,11,16],
      [16,15,12],
      [8,13,10],
      [18,10,13],
      [7,9,12],
      [15,14,12],
      [7,12,14],
      [19,17,16],
      [16,11,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.171,2.099],[1.408,5.404]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.87,0.72],[4.06,5.83,0.65],[6.84,8.62,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.26,
    sill: false,
    ledge: 3.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "peter-wotkehof-41-amsterdam",
  name: "Peter Wotkehof 41",
  description: "De gevel aan de waterzijde is circa 5,01 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000556/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
