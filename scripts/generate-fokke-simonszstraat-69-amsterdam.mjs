// Fokke Simonszstraat 69 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180067",
  origin: [121494.57,485931.45],
  groundHeight: 43.296,
  groundSamplePoints: [[-1.005,-6.562],[-2.098,-6.4],[0.088,-6.723],[-1.158,-7.6]],
  groundNapM: 0.306,
  parts: [
  {
    vertices: [
      [-1.374,5.568,-0.55],
      [2.994,4.891,-0.55],
      [1.378,-5.535,-0.55],
      [-2.994,-4.889,-0.55],
      [1.065,5.189,-0.55],
      [1.177,-5.506,-0.55],
      [-1.752,-5.073,-0.55],
      [2.994,4.891,12.092],
      [1.065,5.189,14.646],
      [-1.374,5.568,11.327],
      [-2.994,-4.889,11.335],
      [1.378,-5.535,11.816],
      [1.177,-5.506,12.083],
      [-1.752,-5.073,12.022],
      [-1.752,-5.073,13.024],
      [-1.661,-4.161,12.956],
      [-0.26,-2.823,14.541],
    ],
    faces: [
      [5,1,2],
      [4,6,0],
      [6,3,0],
      [1,5,4],
      [6,4,5],
      [4,8,7],
      [7,1,4],
      [9,0,3],
      [3,10,9],
      [1,7,11],
      [11,2,1],
      [11,5,2],
      [5,11,12],
      [13,6,5],
      [5,12,13],
      [0,9,4],
      [8,4,9],
      [10,3,6],
      [13,14,10],
      [10,6,13],
      [13,15,14],
      [7,8,16],
      [12,11,16],
      [7,16,11],
      [9,16,8],
      [15,9,10],
      [10,14,15],
      [16,9,15],
      [15,13,12],
      [12,16,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.994,-4.903],[1.379,-5.549]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.68,4.66,0.72],[5.31,7.98,0.58],[8.88,11.55,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.47,
    sill: true,
    ledge: 5.03,
    top: {"center":2.21,"width":3.34,"peak":14.94,"eave":12.32,"form":"tuit","depth":0.17},
  },
  {
    line: [[2.994,4.877],[-1.374,5.554]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.39,0.72],[4.47,6.35,0.58],[7.25,9.13,0.58],[10.03,11.91,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "fokke-simonszstraat-69-amsterdam",
  name: "Fokke Simonszstraat 69 (Amsterdam)",
  description: "Fokke Simonszstraat 69 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00799/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002892?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
