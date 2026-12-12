// Bickersgracht 34 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175939",
  origin: [121071.03,488671.61],
  groundHeight: 44.628,
  groundSamplePoints: [[-5.763,0.481],[-5.85,-0.511],[-5.677,1.474],[-6.81,0.572]],
  groundNapM: 1.638,
  parts: [
  {
    vertices: [
      [4.319,-2.311,-0.55],
      [-4.591,-1.618,-0.55],
      [-4.27,2.081,-0.55],
      [-4.221,2.072,-0.55],
      [-4.201,2.282,-0.55],
      [-4.247,2.353,-0.55],
      [4.553,1.6,-0.55],
      [-2.807,-1.757,-0.55],
      [-2.457,2.199,-0.55],
      [-2.457,2.199,8.98],
      [-2.457,2.199,6.236],
      [-2.807,-1.757,6.255],
      [-2.807,-1.757,8.94],
      [-4.247,2.353,6.184],
      [-4.201,2.282,6.186],
      [-4.221,2.072,6.187],
      [4.553,1.6,9.017],
      [-4.27,2.081,6.185],
      [4.319,-2.311,8.978],
      [-4.591,-1.618,6.203],
    ],
    faces: [
      [3,7,1],
      [1,2,3],
      [4,5,8],
      [7,6,0],
      [8,7,3],
      [3,4,8],
      [6,7,8],
      [12,10,11],
      [10,12,9],
      [13,5,4],
      [4,14,13],
      [14,4,3],
      [3,15,14],
      [10,9,16],
      [6,8,10],
      [10,16,6],
      [2,17,3],
      [15,3,17],
      [6,16,18],
      [18,0,6],
      [11,7,0],
      [11,18,12],
      [18,11,0],
      [17,2,1],
      [1,19,17],
      [19,1,7],
      [7,11,19],
      [5,13,8],
      [10,8,13],
      [16,9,12],
      [12,18,16],
      [19,11,15],
      [15,17,19],
      [10,13,14],
      [10,15,11],
      [10,14,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.246,2.35],[-4.591,-1.621]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.81,0.72],[4.0,5.52,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.16,
    sill: false,
    ledge: 3.33,
  },
];

await canalBuilding(survey, facades, {
  slug: "bickersgracht-34-amsterdam",
  name: "Bickersgracht 34",
  description: "De gevel aan de waterzijde is circa 3,99 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/06/27/TMX7316010203-002633/pano_0005_000020/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
