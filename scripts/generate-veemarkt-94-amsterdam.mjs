// Veemarkt 94 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012075008",
  origin: [124398.19,486723.65],
  groundHeight: 44.018,
  groundSamplePoints: [[0.035,-7.355],[-1.849,-7.363],[1.92,-7.346],[0.04,-8.405]],
  groundNapM: 1.028,
  parts: [
  {
    vertices: [
      [3.798,-5.979,-0.55],
      [-3.74,-6.011,-0.55],
      [-3.794,6.006,-0.55],
      [3.744,6.038,-0.55],
      [-3.768,0.068,-0.55],
      [0.117,6.023,-0.55],
      [0.117,6.023,5.865],
      [0.117,6.023,4.585],
      [-3.794,6.006,6.872],
      [3.744,6.038,4.587],
      [-3.768,0.068,4.636],
      [-3.74,-6.011,4.689],
      [-3.768,0.068,6.866],
      [3.798,-5.979,4.692],
      [0.338,4.977,5.808],
      [0.338,4.977,4.595],
      [3.257,2.85,5.057],
      [3.257,2.85,4.614],
      [3.266,1.947,5.055],
      [3.266,1.947,4.622],
    ],
    faces: [
      [0,1,4],
      [4,2,5],
      [4,3,0],
      [3,4,5],
      [2,8,7],
      [7,5,2],
      [6,7,8],
      [5,7,3],
      [9,3,7],
      [10,4,1],
      [1,11,10],
      [10,2,4],
      [10,12,8],
      [2,10,8],
      [3,9,0],
      [13,0,9],
      [11,1,0],
      [0,13,11],
      [7,6,14],
      [14,15,7],
      [15,14,16],
      [16,17,15],
      [17,16,19],
      [18,19,16],
      [18,10,19],
      [10,18,12],
      [7,15,9],
      [10,11,13],
      [17,9,15],
      [19,10,13],
      [9,17,19],
      [19,13,9],
      [6,8,14],
      [18,16,14],
      [12,14,8],
      [12,18,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.74,-6.021],[3.799,-5.988]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.01,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.65,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "veemarkt-94-amsterdam",
  name: "Veemarkt 94",
  description: "De gevel aan de waterzijde is circa 7,54 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000226/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
