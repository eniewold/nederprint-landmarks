// J.M. van der Meylaan 26 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012082060",
  origin: [124821.71,486762.08],
  groundHeight: 45.026,
  groundSamplePoints: [[0.06,-6.625],[1.57,-6.611],[-1.45,-6.64],[0.07,-7.675]],
  groundNapM: 2.036,
  parts: [
  {
    vertices: [
      [2.943,5.298,-0.55],
      [2.984,5.166,-0.55],
      [3.068,-5.243,-0.55],
      [-2.971,-5.3,-0.55],
      [-3.057,5.246,-0.55],
      [3.054,-3.519,-0.55],
      [-2.983,-3.944,-0.55],
      [-2.971,-5.3,2.725],
      [3.068,-5.243,2.749],
      [3.054,-3.519,3.084],
      [-2.983,-3.944,5.565],
      [-2.983,-3.944,2.989],
      [3.054,-3.519,5.562],
      [2.943,5.298,5.556],
      [-3.057,5.246,5.558],
      [2.984,5.166,5.556],
    ],
    faces: [
      [4,1,5],
      [6,2,3],
      [5,6,4],
      [1,4,0],
      [2,6,5],
      [7,3,2],
      [2,8,7],
      [5,9,8],
      [8,2,5],
      [10,11,9],
      [9,12,10],
      [4,14,13],
      [13,0,4],
      [7,6,3],
      [6,7,11],
      [11,4,6],
      [11,10,14],
      [4,11,14],
      [1,15,9],
      [9,5,1],
      [12,9,15],
      [0,13,15],
      [15,1,0],
      [8,9,11],
      [11,7,8],
      [10,12,14],
      [13,14,15],
      [15,14,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.973,-5.304],[3.067,-5.247]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.15,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "j-m-van-der-meylaan-26-amsterdam",
  name: "J.M. van der Meylaan 26",
  description: "De gevel aan de waterzijde is circa 6,04 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/05/10/TMX7316010203-002136/pano_0000_000053/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
