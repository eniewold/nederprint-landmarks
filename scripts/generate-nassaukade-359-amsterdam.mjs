// Nassaukade 359 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012163910",
  origin: [120268.73,486603.26],
  groundHeight: 44.005,
  groundSamplePoints: [[7.961,4.241],[6.981,5.401],[8.941,3.08],[8.763,4.918]],
  groundNapM: 1.015,
  parts: [
  {
    vertices: [
      [-6.78,0.057,-0.55],
      [4.971,5.688,-0.55],
      [8.891,1.046,-0.55],
      [-2.64,-4.795,-0.55],
      [-4.259,-5.524,-0.55],
      [-5.259,-3.493,-0.55],
      [-7.229,-4.394,-0.55],
      [-8.71,-1.249,-0.55],
      [0.339,-3.285,-0.55],
      [-2.093,2.302,-0.55],
      [-7.229,-4.394,14.634],
      [-5.259,-3.493,14.606],
      [-8.71,-1.249,14.546],
      [-2.64,-4.795,14.639],
      [0.339,-3.285,14.592],
      [-2.093,2.302,16.682],
      [-2.093,2.302,14.435],
      [0.339,-3.285,16.63],
      [-6.78,0.057,14.506],
      [8.891,1.046,17.709],
      [4.971,5.688,17.563],
      [-4.259,-5.524,14.663],
    ],
    faces: [
      [5,3,4],
      [5,6,7],
      [5,0,9],
      [8,1,2],
      [5,8,3],
      [0,5,7],
      [1,8,9],
      [8,5,9],
      [11,6,5],
      [6,11,10],
      [12,7,6],
      [6,10,12],
      [14,3,8],
      [3,14,13],
      [15,16,14],
      [14,17,15],
      [0,18,16],
      [16,9,0],
      [1,20,2],
      [19,2,20],
      [7,12,18],
      [18,0,7],
      [11,5,4],
      [4,21,11],
      [13,4,3],
      [4,13,21],
      [16,15,20],
      [1,9,16],
      [16,20,1],
      [14,8,2],
      [14,19,17],
      [19,14,2],
      [12,10,11],
      [16,18,11],
      [13,14,11],
      [11,21,13],
      [12,11,18],
      [16,11,14],
      [20,15,17],
      [17,19,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.889,1.049],[4.97,5.69]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.87,0.72],[4.95,7.26,0.58],[8.16,10.47,0.58],[11.37,13.68,0.58],[14.58,16.88,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 17.52,
    sill: true,
    ledge: 4.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-359-amsterdam",
  name: "Nassaukade 359",
  description: "De gevel aan de waterzijde is circa 6,07 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241121_0951_Track22_Sphere_00617/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
