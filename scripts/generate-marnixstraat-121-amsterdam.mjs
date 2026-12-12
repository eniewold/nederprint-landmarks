// Marnixstraat 121 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173362",
  origin: [120533.19,488244.41],
  groundHeight: 43.004,
  groundSamplePoints: [[7.322,-2.905],[7.867,-1.524],[6.777,-4.286],[8.298,-3.29]],
  groundNapM: 0.014,
  parts: [
  {
    vertices: [
      [4.975,-5.171,-0.55],
      [-7.153,-0.355,-0.55],
      [-5.002,5.181,-0.55],
      [7.155,0.355,-0.55],
      [5.744,0.915,-0.55],
      [3.566,-4.611,-0.55],
      [7.155,0.355,14.594],
      [5.744,0.915,16.766],
      [4.975,-5.171,14.645],
      [5.929,-1.371,15.337],
      [5.929,-1.371,16.792],
      [3.79,-4.042,16.808],
      [5.631,-1.143,15.853],
      [5.631,-1.143,16.788],
      [-7.153,-0.355,16.699],
      [3.566,-4.611,16.813],
      [-5.002,5.181,16.652],
      [5.516,0.339,16.771],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [4,7,6],
      [6,3,4],
      [3,6,0],
      [8,0,6],
      [10,11,9],
      [12,13,10],
      [10,9,12],
      [14,1,5],
      [5,15,14],
      [8,5,0],
      [5,8,15],
      [16,2,1],
      [1,14,16],
      [12,17,13],
      [2,16,4],
      [7,4,16],
      [11,10,13],
      [14,15,11],
      [7,16,17],
      [11,13,17],
      [14,17,16],
      [14,11,17],
      [11,15,8],
      [17,12,6],
      [6,7,17],
      [9,11,8],
      [9,6,12],
      [9,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.976,-5.171],[7.156,0.353]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.6,0.72],[4.44,6.34,0.58],[6.91,8.81,0.58],[9.94,11.84,0.58],[12.94,14.84,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.32,
    sill: true,
    ledge: 3.84,
    top: {"center":2.97,"width":4.86,"peak":18.71,"eave":15.17,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-121-amsterdam",
  name: "Marnixstraat 121",
  description: "De gevel aan de waterzijde is circa 5,94 m breed met tuitgevel. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001974/pano_0000_000119/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
