// Stettineiland 6 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252871",
  origin: [120333.66,489603.89],
  groundHeight: 44.0977,
  groundSamplePoints: [[-4.3042,7.0224],[-5.2302,6.2484],[-6.1562,5.4744]],
  groundNapM: 1.1077,
  sourceNote: "Het peil volgt de mediaan van drie PDOK-wegmonsters in dezelfde straat achter de huizenrij, circa 2,4 m uit de achtergevel. Zo blijven de absolute 3DBAG-nokhoogten behouden zonder invloed van het water of de oplopende zijstraat. De actuele dakvorm is getoetst aan AHN6 en de BGT. Bij oudere panorama’s is de gevelverdeling geschat.",
  courts: 0,
  parts: [
  {
    vertices: [
      [5.533,-2.867,-0.55],
      [1.848,-5.952,-0.55],
      [-5.543,2.861,-0.55],
      [-1.84,5.957,-0.55],
      [-0.338,4.16,-0.55],
      [-3.987,1.006,-0.55],
      [2.902,0.282,-0.55],
      [-0.787,-2.81,-0.55],
      [-5.543,2.861,6.5993],
      [-3.987,1.006,6.5743],
      [-0.338,4.16,8.9103],
      [-0.338,4.16,6.5473],
      [-3.987,1.006,8.9453],
      [-0.787,-2.81,13.3963],
      [-0.787,-2.81,13.4973],
      [1.848,-5.952,9.6933],
      [-1.84,5.957,6.5713],
      [5.533,-2.867,9.7043],
      [2.902,0.282,13.5113],
      [2.902,0.282,13.4243],
    ],
    faces: [
      [4,2,3],
      [5,4,6],
      [7,0,1],
      [6,7,5],
      [2,4,5],
      [0,7,6],
      [9,2,5],
      [2,9,8],
      [9,12,10],
      [10,11,9],
      [9,5,7],
      [9,13,12],
      [13,9,7],
      [15,7,1],
      [13,15,14],
      [7,15,13],
      [2,8,16],
      [16,3,2],
      [15,1,0],
      [0,17,15],
      [13,14,19],
      [18,19,14],
      [19,18,17],
      [0,6,17],
      [19,17,6],
      [3,16,11],
      [11,4,3],
      [11,10,19],
      [6,4,11],
      [11,19,6],
      [14,15,17],
      [17,18,14],
      [8,9,11],
      [11,16,8],
      [12,13,19],
      [19,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.849,-5.955],[5.534,-2.871]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.17,0.72],[4.36,6.43,0.65],[7.44,9.5,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.14,
    sill: false,
    ledge: 3.69,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-6-amsterdam",
  name: "Stettineiland 6",
  description: "De gevel aan de waterzijde is circa 4,81 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/04/24/TMX7316010203-000277/pano_0001_001288/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
