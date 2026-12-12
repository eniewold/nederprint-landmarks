// Willem Parelstraat 334–360 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252838",
  origin: [123689.99,487059.49],
  groundHeight: 43.602,
  groundSamplePoints: [[8.935,3.03],[-3.061,-8.936]],
  groundNapM: 0.612,
  sourceNote: " De actuele dakvorm is getoetst aan AHN6 en de BGT. Bij oudere panorama’s is de gevelverdeling geschat.",
  courts: 0,
  parts: [
  {
    vertices: [
      [-0.838,10.936,-0.55],
      [10.918,-0.874,-0.55],
      [0.836,-10.943,-0.55],
      [-10.917,0.895,-0.55],
      [0.836,-10.943,19.571],
      [10.918,-0.874,19.554],
      [-0.838,10.936,19.504],
      [-10.917,0.895,19.521],
      [-1.101,-1.214,20.508],
      [-1.101,-1.214,19.54],
      [0.996,-3.464,19.549],
      [0.996,-3.464,20.535],
      [2.213,-2.298,19.547],
      [2.213,-2.298,20.519],
      [1.164,-1.223,19.543],
      [1.164,-1.223,20.506],
      [0.31,0.042,19.538],
      [0.31,0.042,20.49],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,2,1],
      [2,5,4],
      [3,7,6],
      [6,0,3],
      [7,3,2],
      [2,4,7],
      [0,6,1],
      [5,1,6],
      [8,9,10],
      [10,11,8],
      [13,10,12],
      [10,13,11],
      [14,15,12],
      [13,12,15],
      [16,17,14],
      [15,14,17],
      [9,8,17],
      [17,16,9],
      [9,7,4],
      [16,14,5],
      [7,9,16],
      [10,9,4],
      [6,7,16],
      [10,4,12],
      [6,16,5],
      [5,12,4],
      [12,5,14],
      [11,13,15],
      [17,8,15],
      [11,15,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.835,-10.945],[10.918,-0.875]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.1,0.72],[4.29,6.4,0.65],[7.41,9.52,0.65],[10.53,12.64,0.65],[13.65,15.76,0.65],[16.77,18.88,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 19.52,
    sill: false,
    ledge: 3.62,
  },
];

await canalBuilding(survey, facades, {
  slug: "willem-parelstraat-334360-amsterdam",
  name: "Willem Parelstraat 334–360",
  description: "De gevel aan de waterzijde is circa 14,25 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/03/19/TMX7316010203-002049/pano_0000_000649/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
