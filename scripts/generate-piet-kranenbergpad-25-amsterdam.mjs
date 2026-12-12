// Piet Kranenbergpad 25 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012201884",
  origin: [118553.21,483883.19],
  groundHeight: 42.876,
  groundSamplePoints: [[3.695,0.947],[3.473,1.818],[3.918,0.077],[4.712,1.208]],
  groundNapM: -0.114,
  parts: [
  {
    vertices: [
      [-2.821,1.133,-0.55],
      [1.945,2.351,-0.55],
      [2.836,-1.13,-0.55],
      [-1.93,-2.349,-0.55],
      [0.264,-1.787,-0.55],
      [-0.507,1.724,-0.55],
      [2.836,-1.13,2.388],
      [1.945,2.351,2.424],
      [-0.507,1.724,3.526],
      [-2.821,1.133,2.364],
      [-1.93,-2.349,2.442],
      [0.264,-1.787,3.544],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [1,7,6],
      [6,2,1],
      [5,8,7],
      [7,1,5],
      [9,0,3],
      [3,10,9],
      [0,9,5],
      [8,5,9],
      [10,3,4],
      [4,11,10],
      [6,4,2],
      [4,6,11],
      [8,9,11],
      [10,11,9],
      [7,8,6],
      [11,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.833,-1.128],[1.942,2.353]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,1.95,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "piet-kranenbergpad-25-amsterdam",
  name: "Piet Kranenbergpad 25",
  description: "De gevel aan de waterzijde is circa 3,59 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/03/10/TMX7316010203-000199/pano_0002_000997/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
