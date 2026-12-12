// Nassaukade 319 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012155657",
  origin: [120137.53,486890.18],
  groundHeight: 43.59,
  groundSamplePoints: [[8.546,3.87],[7.794,5.028],[9.299,2.712],[9.427,4.442]],
  groundNapM: 0.6,
  courts: 0,
  voids: "Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 8 m².",
  parts: [
  {
    vertices: [
      [5.911,5.445,-0.55],
      [8.92,0.816,-0.55],
      [-3.972,-5.03,-0.55],
      [-4.399,-5.165,-0.55],
      [-6.05,-1.444,-0.55],
      [-6.186,-1.492,-0.55],
      [-7.023,-0.188,-0.55],
      [-6.05,-1.444,18.253],
      [-4.399,-5.165,18.286],
      [-3.972,-5.03,18.298],
      [8.92,0.816,18.674],
      [5.911,5.445,18.607],
      [-7.023,-0.188,18.23],
      [-6.186,-1.492,18.249],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [4,5,6],
      [0,2,4],
      [4,6,0],
      [7,4,3],
      [3,8,7],
      [8,3,2],
      [2,9,8],
      [0,11,1],
      [10,1,11],
      [9,2,1],
      [1,10,9],
      [6,12,0],
      [11,0,12],
      [13,5,4],
      [4,7,13],
      [12,6,5],
      [5,13,12],
      [10,11,9],
      [8,9,7],
      [12,13,7],
      [7,9,11],
      [12,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.919,0.819],[5.91,5.45]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.25,3.09,0.72],[4.17,6.15,0.58],[7.05,9.03,0.58],[9.93,11.9,0.58],[12.8,14.78,0.58],[15.68,17.65,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 18.57,
    sill: true,
    ledge: 3.89,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-319-amsterdam",
  name: "Nassaukade 319",
  description: "De gevel aan de waterzijde is circa 5,52 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241121_0951_Track22_Sphere_00553/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
