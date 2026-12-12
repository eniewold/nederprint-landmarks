// Houtmankade 95 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172102",
  origin: [120764.1,488900.82],
  groundHeight: 44.154,
  groundSamplePoints: [[-6.836,2.872],[-7.375,1.591],[-6.297,4.153],[-7.804,3.279]],
  groundNapM: 1.164,
  parts: [
  {
    vertices: [
      [4.514,-4.916,-0.55],
      [-6.67,-0.21,-0.55],
      [-4.513,4.913,-0.55],
      [6.662,0.212,-0.55],
      [5.404,0.742,-0.55],
      [3.351,-4.426,-0.55],
      [6.662,0.212,14.145],
      [5.404,0.742,16.703],
      [-6.67,-0.21,16.596],
      [3.351,-4.426,16.694],
      [4.514,-4.916,14.334],
      [-4.513,4.913,16.606],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,0],
      [10,0,6],
      [8,2,1],
      [2,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,9],
      [9,10,6],
      [8,9,7],
      [7,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.514,4.91],[-6.67,-0.214]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.63,0.72],[4.71,6.84,0.58],[7.74,9.87,0.58],[10.77,12.89,0.58],[13.79,15.92,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 16.56,
    sill: true,
    ledge: 4.15,
  },
];

await canalBuilding(survey, facades, {
  slug: "houtmankade-95-amsterdam",
  name: "Houtmankade 95",
  description: "De gevel aan de waterzijde is circa 5,56 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/22/TMX7316010203-002538/pano_0000_003801/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
