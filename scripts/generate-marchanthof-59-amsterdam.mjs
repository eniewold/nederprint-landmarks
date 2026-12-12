// Marchanthof 59 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012141277",
  origin: [114701.98,488131.22],
  groundHeight: 42.228,
  groundSamplePoints: [[-0.077,4.195],[2.171,4.235],[-2.326,4.155],[-0.096,5.245]],
  groundNapM: -0.762,
  parts: [
  {
    vertices: [
      [4.573,-2.745,-0.55],
      [-4.428,-2.931,-0.55],
      [-4.547,2.77,-0.55],
      [4.448,2.929,-0.55],
      [-1.211,2.829,-0.55],
      [-1.309,-2.866,-0.55],
      [4.448,2.929,2.839],
      [-1.211,2.829,8.514],
      [-4.428,-2.931,8.414],
      [-1.309,-2.866,8.455],
      [-1.309,-2.866,8.729],
      [-1.129,0.091,8.487],
      [4.573,-2.745,2.83],
      [-4.547,2.77,8.47],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [9,10,11],
      [3,6,12],
      [12,0,3],
      [8,2,1],
      [2,8,13],
      [2,13,4],
      [7,4,13],
      [12,5,0],
      [9,12,10],
      [5,12,9],
      [9,11,8],
      [13,8,11],
      [7,13,11],
      [6,7,11],
      [10,12,11],
      [6,11,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.444,2.925],[-4.551,2.765]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.7,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.34,
    sill: false,
    ledge: null,
    top: {"center":4.5,"width":7.92,"peak":8.5,"eave":4.19,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "marchanthof-59-amsterdam",
  name: "Marchanthof 59",
  description: "De gevel aan de waterzijde is circa 9,0 m breed met tuitgevel. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-15_05-51-37_01337/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
