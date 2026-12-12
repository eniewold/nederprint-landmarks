// Alexanderkade 5 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170657",
  origin: [123117.27,486248.19],
  groundHeight: 44.459,
  groundSamplePoints: [[6.071,-4.538],[5.022,-5.683],[7.12,-3.394],[6.845,-5.248]],
  groundNapM: 1.469,
  parts: [
  {
    vertices: [
      [-4.256,4.764,-0.55],
      [-2.56,5.627,-0.55],
      [7.171,-1.337,-0.55],
      [6.959,-1.577,-0.55],
      [6.885,-1.511,-0.55],
      [2.974,-5.916,-0.55],
      [-7.028,1.247,-0.55],
      [6.189,-0.635,-0.55],
      [2.035,-5.243,-0.55],
      [-2.56,5.627,18.326],
      [-4.256,4.764,18.26],
      [-7.028,1.247,18.26],
      [2.035,-5.243,19.177],
      [2.974,-5.916,17.006],
      [6.885,-1.511,17.122],
      [6.959,-1.577,16.933],
      [6.189,-0.635,19.211],
      [7.171,-1.337,16.939],
    ],
    faces: [
      [8,1,7],
      [4,2,3],
      [4,5,8],
      [8,6,0],
      [2,4,7],
      [1,8,0],
      [8,7,4],
      [0,10,1],
      [9,1,10],
      [10,0,6],
      [6,11,10],
      [11,6,8],
      [8,12,11],
      [4,14,13],
      [13,5,4],
      [15,4,3],
      [4,15,14],
      [1,9,7],
      [16,7,9],
      [2,17,15],
      [15,3,2],
      [13,8,5],
      [8,13,12],
      [7,16,17],
      [17,2,7],
      [11,12,10],
      [9,10,12],
      [16,9,12],
      [14,15,17],
      [12,13,14],
      [14,17,16],
      [16,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.977,-5.915],[7.175,-1.337]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.97,0.72],[5.05,7.43,0.58],[8.33,10.71,0.58],[11.61,13.99,0.58],[14.89,17.27,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 17.91,
    sill: true,
    ledge: 4.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "alexanderkade-5-amsterdam",
  name: "Alexanderkade 5",
  description: "De gevel aan de waterzijde is circa 6,21 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/06/24/TMX7316010203-002625/pano_0002_000010/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
