// Houtmankade 81 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173108",
  origin: [120786.68,488960.75],
  groundHeight: 44.207,
  groundSamplePoints: [[-7.007,2.203],[-7.412,0.918],[-6.602,3.488],[-8.008,2.519]],
  groundNapM: 1.217,
  parts: [
  {
    vertices: [
      [-4.909,4.371,-0.55],
      [6.539,0.768,-0.55],
      [4.918,-4.373,-0.55],
      [-6.528,-0.769,-0.55],
      [4.319,-4.184,-0.55],
      [-5.524,2.419,-0.55],
      [6.017,0.933,-0.55],
      [4.918,-4.373,15.246],
      [6.539,0.768,15.268],
      [6.017,0.933,15.89],
      [-4.909,4.371,15.828],
      [-5.524,2.419,16.494],
      [-6.528,-0.769,15.661],
      [4.319,-4.184,15.962],
      [4.614,-1.185,16.68],
    ],
    faces: [
      [6,2,4],
      [4,3,5],
      [5,0,6],
      [2,6,1],
      [4,5,6],
      [1,8,7],
      [7,2,1],
      [0,10,6],
      [9,6,10],
      [6,9,8],
      [8,1,6],
      [12,5,3],
      [5,12,11],
      [10,0,5],
      [5,11,10],
      [12,3,4],
      [4,13,12],
      [7,4,2],
      [4,7,13],
      [9,10,14],
      [11,14,10],
      [8,9,14],
      [13,7,14],
      [8,14,7],
      [12,13,14],
      [14,11,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.909,4.368],[-6.529,-0.773]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.46,0.72],[4.54,6.55,0.58],[7.45,9.45,0.58],[10.35,12.35,0.58],[13.25,15.26,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.9,
    sill: true,
    ledge: 3.98,
  },
];

await canalBuilding(survey, facades, {
  slug: "houtmankade-81-amsterdam",
  name: "Houtmankade 81",
  description: "De gevel aan de waterzijde is circa 5,39 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/22/TMX7316010203-002538/pano_0000_003787/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
