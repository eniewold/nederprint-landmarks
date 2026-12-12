// Kinkerstraat 110 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012165799",
  origin: [119849.38,486704.78],
  groundHeight: 44.671,
  groundSamplePoints: [[-3.602,-1.491],[-4.848,1.554],[-2.356,-4.536],[-4.574,-1.889]],
  groundNapM: 1.681,
  parts: [
  {
    vertices: [
      [4.855,-4.873,-0.55],
      [0.14,-7.06,-0.55],
      [-1.78,-2.501,-0.55],
      [-1.69,-2.461,-0.55],
      [-4.843,5.12,-0.55],
      [-0.186,7.02,-0.55],
      [4.159,-5.196,-0.55],
      [4.468,-3.96,-0.55],
      [4.468,-3.96,15.913],
      [-0.186,7.02,16.195],
      [-4.843,5.12,15.808],
      [-1.69,-2.461,15.61],
      [-1.78,-2.501,15.602],
      [0.14,-7.06,15.485],
      [4.855,-4.873,13.449],
      [4.159,-5.196,13.456],
      [4.159,-5.196,15.83],
      [3.994,-4.201,15.871],
    ],
    faces: [
      [3,6,1],
      [1,2,3],
      [3,4,5],
      [6,7,0],
      [7,3,5],
      [6,3,7],
      [5,9,8],
      [8,7,5],
      [4,10,5],
      [9,5,10],
      [11,4,3],
      [4,11,10],
      [2,12,3],
      [11,3,12],
      [13,2,1],
      [2,13,12],
      [7,8,14],
      [14,0,7],
      [15,1,6],
      [15,16,13],
      [1,15,13],
      [14,6,0],
      [6,14,15],
      [15,17,16],
      [8,15,14],
      [15,8,17],
      [12,13,11],
      [9,10,11],
      [17,8,11],
      [16,17,13],
      [9,11,8],
      [17,11,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.844,5.11],[0.139,-7.07]],
    margin: 0.24,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,3.37,0.72],[4.45,6.39,0.58],[7.29,9.23,0.58],[10.13,12.06,0.58],[12.96,14.9,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.54,
    sill: false,
    ledge: 3.89,
  },
];

await canalBuilding(survey, facades, {
  slug: "kinkerstraat-110-amsterdam",
  name: "Kinkerstraat 110",
  description: "De gevel aan de waterzijde is circa 13,16 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-46-40_01725/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
