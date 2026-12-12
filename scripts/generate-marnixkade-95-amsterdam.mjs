// Marnixkade 95 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173527",
  origin: [120273.62,487724.05],
  groundHeight: 43.673,
  groundSamplePoints: [[-6.38,2.549],[-5.819,3.972],[-6.942,1.126],[-7.357,2.935]],
  groundNapM: 0.683,
  parts: [
  {
    vertices: [
      [4.007,-4.902,-0.55],
      [-6.243,-0.803,-0.55],
      [-3.997,4.889,-0.55],
      [6.253,0.788,-0.55],
      [5.209,-1.857,-0.55],
      [0.128,-3.351,-0.55],
      [-3.068,-2.072,-0.55],
      [-5.062,2.191,-0.55],
      [4.007,-4.902,13.314],
      [5.209,-1.857,16.439],
      [0.128,-3.351,13.28],
      [-5.062,2.191,16.296],
      [-6.243,-0.803,13.225],
      [-3.068,-2.072,13.252],
      [-3.068,-2.072,14.982],
      [0.128,-3.351,14.977],
      [0.925,-1.822,14.918],
      [-1.579,-0.793,14.921],
      [6.253,0.788,13.639],
      [-3.997,4.889,13.439],
    ],
    faces: [
      [5,4,0],
      [2,5,6],
      [6,1,7],
      [5,2,3],
      [5,3,4],
      [2,6,7],
      [4,9,8],
      [8,0,4],
      [10,5,0],
      [0,8,10],
      [12,7,1],
      [7,12,11],
      [12,1,6],
      [6,13,12],
      [13,6,5],
      [10,15,14],
      [10,13,5],
      [13,10,14],
      [10,16,15],
      [14,17,13],
      [2,19,3],
      [18,3,19],
      [19,2,7],
      [7,11,19],
      [3,18,4],
      [9,4,18],
      [15,16,17],
      [17,14,15],
      [18,19,11],
      [11,9,18],
      [10,8,16],
      [12,13,11],
      [9,16,8],
      [17,11,13],
      [16,9,17],
      [11,17,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.002,4.9],[-6.247,-0.792]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.81,0.72],[4.89,7.09,0.58],[7.99,10.18,0.58],[11.08,13.27,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.91,
    sill: true,
    ledge: 4.33,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixkade-95-amsterdam",
  name: "Marnixkade 95",
  description: "De gevel aan de waterzijde is circa 6,12 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track12_Sphere_00048/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
