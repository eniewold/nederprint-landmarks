// IJburglaan 854 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012071728",
  origin: [128324.66,485267.12],
  groundHeight: 45.365,
  groundSamplePoints: [[5.2,5.916],[6.169,5.065],[4.231,6.768],[5.893,6.705]],
  groundNapM: 2.375,
  parts: [
  {
    vertices: [
      [-2.37,-6.613,-0.55],
      [-6.247,-3.207,-0.55],
      [2.372,6.602,-0.55],
      [6.247,3.195,-0.55],
      [-0.533,-4.522,-0.55],
      [-4.342,-1.039,-0.55],
      [-4.342,-1.039,11.681],
      [-4.342,-1.039,3.804],
      [-0.533,-4.522,3.807],
      [-0.533,-4.522,11.696],
      [6.247,3.195,13.709],
      [2.372,6.602,13.673],
      [-6.247,-3.207,3.858],
      [-2.37,-6.613,3.859],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [6,7,8],
      [8,9,6],
      [3,10,8],
      [8,4,3],
      [9,8,10],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [2,11,3],
      [10,3,11],
      [7,5,1],
      [1,12,7],
      [12,1,0],
      [0,13,12],
      [4,8,0],
      [13,0,8],
      [6,9,10],
      [10,11,6],
      [7,12,8],
      [13,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.247,-3.203],[-2.371,-6.609]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.17,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.81,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "ijburglaan-854-amsterdam",
  name: "IJburglaan 854",
  description: "De gevel aan de waterzijde is circa 5,16 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000475/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
