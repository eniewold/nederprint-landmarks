// Aaf Bouberstraat 53–57 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012087097",
  origin: [116324.31,485564.3],
  groundHeight: 42.44,
  groundSamplePoints: [[-7.94,-0.212],[-7.91,-2.784],[-7.969,2.36],[-8.99,-0.224]],
  groundNapM: -0.55,
  parts: [
  {
    vertices: [
      [-6.648,4.943,-0.55],
      [6.527,5.096,-0.55],
      [6.647,-5.194,-0.55],
      [1.946,-5.247,-0.55],
      [1.936,-4.346,-0.55],
      [-1.864,-4.39,-0.55],
      [-1.853,-5.291,-0.55],
      [-6.53,-5.345,-0.55],
      [-1.864,-4.39,5.513],
      [1.936,-4.346,5.503],
      [-6.53,-5.345,5.526],
      [-1.853,-5.291,5.514],
      [6.527,5.096,5.483],
      [-6.648,4.943,5.517],
      [1.946,-5.247,5.504],
      [6.647,-5.194,5.492],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [5,6,7],
      [1,4,0],
      [5,7,0],
      [0,4,5],
      [9,5,4],
      [5,9,8],
      [11,7,6],
      [7,11,10],
      [5,8,6],
      [11,6,8],
      [0,13,12],
      [12,1,0],
      [13,0,7],
      [7,10,13],
      [9,4,3],
      [3,14,9],
      [15,3,2],
      [3,15,14],
      [1,12,2],
      [15,2,12],
      [9,14,15],
      [10,11,8],
      [12,13,9],
      [9,15,12],
      [10,8,13],
      [8,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.649,4.948],[-6.531,-5.341]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.46,0.72],[3.65,4.84,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.48,
    sill: false,
    ledge: 2.98,
  },
];

await canalBuilding(survey, facades, {
  slug: "aaf-bouberstraat-5357-amsterdam",
  name: "Aaf Bouberstraat 53–57",
  description: "De gevel aan de waterzijde is circa 10,29 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/05/08/TMX7316010203-000288/pano_0001_001094/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
