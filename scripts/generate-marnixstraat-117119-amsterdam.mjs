// Marnixstraat 117–119 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169693",
  origin: [120535.36,488249.94],
  groundHeight: 42.955,
  groundSamplePoints: [[7.333,-2.908],[6.787,-4.29],[7.878,-1.525],[8.31,-3.293]],
  groundNapM: -0.035,
  parts: [
  {
    vertices: [
      [4.985,-5.176,-0.55],
      [-7.172,-0.35,-0.55],
      [-4.977,5.175,-0.55],
      [7.167,0.354,-0.55],
      [5.779,0.905,-0.55],
      [3.566,-4.613,-0.55],
      [7.167,0.354,14.783],
      [5.779,0.905,16.827],
      [-7.172,-0.35,16.756],
      [3.566,-4.613,16.826],
      [4.985,-5.176,14.737],
      [-4.977,5.175,16.757],
      [6.15,-1.853,14.952],
      [6.15,-1.853,16.835],
      [3.697,-4.285,16.826],
      [5.636,0.549,16.827],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,10],
      [10,0,3],
      [8,2,1],
      [2,8,11],
      [12,13,14],
      [12,15,13],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [12,14,10],
      [7,15,6],
      [9,10,14],
      [12,6,15],
      [12,10,6],
      [14,13,15],
      [8,9,14],
      [7,11,15],
      [8,14,11],
      [15,11,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.986,-5.177],[7.168,0.353]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.34,0.72],[4.42,6.34,0.58],[7.24,9.16,0.58],[10.06,11.97,0.58],[12.87,14.79,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.43,
    sill: true,
    ledge: 3.86,
  },
  {
    line: [[-4.976,5.175],[-7.171,-0.35]],
    margin: 0.48,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.67,0.58],[4.75,6.91,0.58],[7.81,9.96,0.58],[10.86,13.02,0.58],[13.92,16.08,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-117119-amsterdam",
  name: "Marnixstraat 117–119",
  description: "De gevel aan de waterzijde is circa 5,94 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02615/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
