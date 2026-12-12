// Jacob Catskade 5 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167349",
  origin: [120368.99,488280.93],
  groundHeight: 44.002,
  groundSamplePoints: [[-2.733,7.152],[-3.993,6.66],[-1.473,7.643],[-3.114,8.13]],
  groundNapM: 1.012,
  parts: [
  {
    vertices: [
      [-1.291,6.09,-0.55],
      [0.269,6.701,-0.55],
      [0.209,6.851,-0.55],
      [0.277,6.878,-0.55],
      [4.763,-4.883,-0.55],
      [-0.292,-6.81,-0.55],
      [-4.763,4.911,-0.55],
      [-1.351,6.242,-0.55],
      [4.66,-4.616,-0.55],
      [-0.5,-6.266,-0.55],
      [-0.5,-6.266,15.027],
      [-0.5,-6.266,13.621],
      [4.66,-4.616,12.944],
      [4.66,-4.616,14.951],
      [0.209,6.851,15.814],
      [0.269,6.701,15.803],
      [0.277,6.878,15.813],
      [-1.291,6.09,15.819],
      [-1.351,6.242,15.83],
      [-4.763,4.911,15.866],
      [-0.292,-6.81,12.602],
      [4.763,-4.883,12.443],
    ],
    faces: [
      [1,2,3],
      [8,4,5],
      [0,9,6],
      [6,7,0],
      [1,3,8],
      [9,8,5],
      [0,1,8],
      [9,0,8],
      [13,11,12],
      [11,13,10],
      [15,2,1],
      [2,15,14],
      [2,14,16],
      [16,3,2],
      [7,18,17],
      [17,0,7],
      [6,19,18],
      [18,7,6],
      [0,17,15],
      [15,1,0],
      [11,6,9],
      [11,10,19],
      [6,11,19],
      [20,9,5],
      [9,20,11],
      [8,12,21],
      [21,4,8],
      [21,5,4],
      [5,21,20],
      [3,16,12],
      [12,8,3],
      [13,12,16],
      [20,21,12],
      [12,11,20],
      [19,10,17],
      [17,18,19],
      [16,14,15],
      [13,17,10],
      [13,16,15],
      [15,17,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.278,6.877],[-4.762,4.911]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.28,3.5,0.72],[4.67,7.39,0.65],[8.4,11.12,0.65],[12.13,14.85,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.77,
    sill: false,
    ledge: 4.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-5-amsterdam",
  name: "Jacob Catskade 5",
  description: "De gevel aan de waterzijde is circa 5,41 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_00315/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
