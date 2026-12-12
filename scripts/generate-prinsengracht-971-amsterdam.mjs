// Prinsengracht 971 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180182",
  origin: [121325.59,486159.83],
  groundHeight: 43.803,
  groundSamplePoints: [[-1.902,-8.357],[-0.67,-8.632],[-3.135,-8.082],[-2.131,-9.381]],
  groundNapM: 0.813,
  parts: [
  {
    vertices: [
      [0.857,-7.576,-0.55],
      [-4.072,-6.476,-0.55],
      [-0.847,7.611,-0.55],
      [4.079,6.484,-0.55],
      [-1.402,5.188,-0.55],
      [3.483,3.884,-0.55],
      [-1.524,-7.045,-0.55],
      [0.857,-7.576,11.144],
      [3.483,3.884,2.22],
      [3.483,3.884,10.952],
      [-4.072,-6.476,10.656],
      [-1.524,-7.045,15.112],
      [4.079,6.484,2.141],
      [-0.847,7.611,2.19],
      [0.897,4.326,2.25],
      [0.897,4.326,15.214],
      [-1.402,5.188,11.075],
      [-1.402,5.188,2.264],
      [0.822,3.974,15.211],
      [0.822,3.974,2.26],
    ],
    faces: [
      [4,6,1],
      [3,4,2],
      [4,3,5],
      [6,5,0],
      [6,4,5],
      [8,9,7],
      [0,5,8],
      [8,7,0],
      [10,1,6],
      [6,11,10],
      [2,13,12],
      [12,3,2],
      [14,15,9],
      [9,8,14],
      [17,4,1],
      [17,10,16],
      [10,17,1],
      [3,12,5],
      [8,5,12],
      [13,2,4],
      [4,17,13],
      [7,6,0],
      [6,7,11],
      [17,16,19],
      [18,19,16],
      [15,14,19],
      [19,18,15],
      [13,17,14],
      [8,12,14],
      [19,14,17],
      [13,14,12],
      [18,16,10],
      [10,11,18],
      [7,9,11],
      [18,11,9],
      [15,18,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.073,-6.489],[0.857,-7.589]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.34,0.72],[5.42,7.91,0.58],[8.81,11.3,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.94,
    sill: true,
    ledge: 4.86,
    top: {"center":2.53,"width":3.97,"peak":15.0,"eave":11.79,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-971-amsterdam",
  name: "Prinsengracht 971",
  description: "De gevel aan de waterzijde is circa 5,05 m breed met tuitgevel. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01561/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
