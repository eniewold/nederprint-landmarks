// Willem Parelstraat 396–432 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252757",
  origin: [123715.14,487084.52],
  groundHeight: 43.45,
  groundSamplePoints: [[10.264,4.334],[11.009,5.074]],
  groundNapM: 0.46,
  sourceNote: " De actuele dakvorm is getoetst aan AHN6 en de BGT. Bij oudere panorama’s is de gevelverdeling geschat.",
  courts: 0,
  parts: [
  {
    vertices: [
      [0.483,12.255,-0.55],
      [12.249,0.425,-0.55],
      [-0.479,-12.253,-0.55],
      [-12.254,-0.422,-0.55],
      [-0.479,-12.253,19.668],
      [12.249,0.425,19.639],
      [0.483,12.255,19.776],
      [-12.254,-0.422,19.805],
      [-0.78,-1.24,20.651],
      [-0.78,-1.24,19.722],
      [-2.011,-3.547,19.72],
      [-2.011,-3.547,20.66],
      [-0.92,-4.242,20.639],
      [-0.92,-4.242,19.709],
      [0.81,-2.586,19.705],
      [0.81,-2.586,20.62],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,2,1],
      [2,5,4],
      [3,7,6],
      [6,0,3],
      [8,9,10],
      [10,11,8],
      [4,3,2],
      [3,4,7],
      [0,6,5],
      [5,1,0],
      [15,13,14],
      [13,15,12],
      [9,8,15],
      [15,14,9],
      [12,10,13],
      [10,12,11],
      [10,7,4],
      [7,10,9],
      [5,6,9],
      [13,10,4],
      [7,9,6],
      [13,4,14],
      [5,9,14],
      [5,14,4],
      [15,8,12],
      [11,12,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.479,-12.254],[12.249,0.424]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,3.12,0.72],[4.31,6.43,0.65],[7.44,9.57,0.65],[10.58,12.7,0.65],[13.71,15.83,0.65],[16.84,18.97,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 19.61,
    sill: false,
    ledge: 3.64,
  },
];

await canalBuilding(survey, facades, {
  slug: "willem-parelstraat-396432-amsterdam",
  name: "Willem Parelstraat 396–432",
  description: "De gevel aan de waterzijde is circa 17,96 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/03/19/TMX7316010203-002049/pano_0000_000642/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
