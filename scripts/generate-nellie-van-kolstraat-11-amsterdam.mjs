// Nellie van Kolstraat 11 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012141330",
  origin: [115723.44,488214.96],
  groundHeight: 42.111,
  groundSamplePoints: [[-0.398,5.208],[-2.397,5.169],[1.602,5.247],[-0.418,6.258]],
  groundNapM: -0.879,
  parts: [
  {
    vertices: [
      [-4.373,3.779,-0.55],
      [3.625,3.934,-0.55],
      [3.785,-4.295,-0.55],
      [-2.258,-4.415,-0.55],
      [-2.318,-1.416,-0.55],
      [-4.271,-1.454,-0.55],
      [3.728,-1.317,-0.55],
      [-4.277,-1.172,-0.55],
      [-4.277,-1.172,3.069],
      [-4.271,-1.454,3.074],
      [-4.373,3.779,5.779],
      [-4.277,-1.172,5.72],
      [3.785,-4.295,3.148],
      [3.728,-1.317,3.094],
      [-2.258,-4.415,3.133],
      [3.625,3.934,5.774],
      [-2.318,-1.416,3.079],
      [3.728,-1.317,5.712],
    ],
    faces: [
      [3,6,2],
      [6,3,4],
      [4,5,7],
      [4,0,1],
      [6,4,1],
      [0,4,7],
      [8,7,5],
      [5,9,8],
      [8,0,7],
      [8,11,10],
      [0,8,10],
      [6,13,2],
      [12,2,13],
      [14,3,2],
      [2,12,14],
      [0,10,15],
      [15,1,0],
      [9,5,4],
      [4,16,9],
      [16,4,3],
      [3,14,16],
      [1,15,13],
      [13,6,1],
      [17,13,15],
      [11,8,13],
      [13,17,11],
      [15,10,11],
      [11,17,15],
      [14,12,13],
      [8,9,16],
      [16,14,13],
      [13,8,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.628,3.936],[-4.371,3.781]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.59,0.72],[3.78,5.09,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.73,
    sill: false,
    ledge: 3.11,
  },
];

await canalBuilding(survey, facades, {
  slug: "nellie-van-kolstraat-11-amsterdam",
  name: "Nellie van Kolstraat 11",
  description: "De gevel aan de waterzijde is circa 8,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/06/30/TMX7316010203-002654/pano_0010_000070/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
