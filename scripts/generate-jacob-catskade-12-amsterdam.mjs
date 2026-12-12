// Jacob Catskade 12 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012160358",
  origin: [120344.44,488356.68],
  groundHeight: 44.194,
  groundSamplePoints: [[2.726,-7.101],[4.01,-6.607],[1.443,-7.594],[3.103,-8.08]],
  groundNapM: 1.204,
  parts: [
  {
    vertices: [
      [-4.812,4.861,-0.55],
      [0.321,6.837,-0.55],
      [4.808,-4.851,-0.55],
      [-0.325,-6.827,-0.55],
      [4.425,-3.856,-0.55],
      [-0.754,-5.711,-0.55],
      [0.321,6.837,16.476],
      [-4.812,4.861,16.506],
      [-0.754,-5.711,16.811],
      [4.425,-3.856,16.785],
      [4.425,-3.856,16.784],
      [-0.325,-6.827,14.232],
      [4.808,-4.851,14.48],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [5,4,3],
      [0,7,6],
      [6,1,0],
      [7,0,5],
      [5,8,7],
      [10,8,9],
      [11,5,3],
      [5,11,8],
      [1,6,4],
      [10,4,6],
      [11,3,2],
      [2,12,11],
      [10,9,12],
      [2,4,12],
      [10,12,4],
      [7,8,6],
      [10,6,8],
      [11,9,8],
      [9,11,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.325,-6.828],[4.808,-4.853]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.33,0.72],[4.41,6.32,0.58],[7.22,9.13,0.58],[10.03,11.93,0.58],[12.83,14.74,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.38,
    sill: true,
    ledge: 3.85,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-12-amsterdam",
  name: "Jacob Catskade 12",
  description: "De gevel aan de waterzijde is circa 5,5 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/05/02/TMX7316010203-002554/pano_0000_006699/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
