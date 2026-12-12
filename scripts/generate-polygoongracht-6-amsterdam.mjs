// Polygoongracht 6 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012109534",
  origin: [128718.43,485351.38],
  groundHeight: 43.283,
  groundSamplePoints: [[5.688,0.551],[-0.181,5.703]],
  groundNapM: 0.293,
  parts: [
  {
    vertices: [
      [3.583,7.936,-0.55],
      [7.424,4.569,-0.55],
      [-3.58,-7.949,-0.55],
      [-7.418,-4.578,-0.55],
      [-3.225,0.193,-0.55],
      [-0.389,-4.32,-0.55],
      [3.583,7.936,11.327],
      [-3.225,0.193,5.459],
      [-3.225,0.193,11.316],
      [-2.654,-0.313,5.459],
      [-2.654,-0.313,11.316],
      [7.424,4.569,11.326],
      [-7.418,-4.578,5.338],
      [-3.58,-7.949,5.338],
      [-0.389,-4.32,5.431],
      [-0.389,-4.32,11.314],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [0,6,11],
      [11,1,0],
      [12,4,3],
      [4,12,7],
      [12,3,2],
      [2,13,12],
      [5,14,13],
      [13,2,5],
      [15,9,14],
      [9,15,10],
      [1,11,14],
      [14,5,1],
      [15,14,11],
      [12,13,14],
      [9,7,12],
      [12,14,9],
      [6,8,10],
      [15,11,10],
      [6,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.425,4.572],[3.583,7.94]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.64,0.72],[3.83,5.43,0.65],[6.44,8.04,0.65],[9.05,10.65,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.29,
    sill: false,
    ledge: 3.16,
  },
];

await canalBuilding(survey, facades, {
  slug: "polygoongracht-6-amsterdam",
  name: "Polygoongracht 6",
  description: "De gevel aan de waterzijde is circa 5,11 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000608/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
