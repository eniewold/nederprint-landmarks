// Marnixstraat 151–155 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173178",
  origin: [120488.43,488130.44],
  groundHeight: 43.075,
  groundSamplePoints: [[7.559,-2.928],[8.918,0.538],[6.199,-6.394],[8.536,-3.311]],
  groundNapM: 0.085,
  parts: [
  {
    vertices: [
      [-8.979,-4.438,-0.55],
      [-3.529,9.43,-0.55],
      [9.021,4.498,-0.55],
      [3.583,-9.367,-0.55],
      [-8.968,-4.628,-0.55],
      [-8.908,-4.47,-0.55],
      [2.486,-8.929,-0.55],
      [8.206,4.818,-0.55],
      [-8.968,-4.628,16.475],
      [2.486,-8.929,13.496],
      [2.486,-8.929,16.417],
      [-3.529,9.43,16.502],
      [-8.979,-4.438,16.476],
      [-8.908,-4.47,16.476],
      [9.021,4.498,13.591],
      [8.206,4.818,13.59],
      [3.583,-9.367,13.498],
      [8.206,4.818,16.442],
    ],
    faces: [
      [6,4,5],
      [5,0,1],
      [7,2,3],
      [6,5,1],
      [6,7,3],
      [7,6,1],
      [9,4,6],
      [9,10,8],
      [4,9,8],
      [12,1,0],
      [1,12,11],
      [12,0,5],
      [5,13,12],
      [8,5,4],
      [5,8,13],
      [7,15,2],
      [14,2,15],
      [2,14,16],
      [16,3,2],
      [1,11,15],
      [15,7,1],
      [17,15,11],
      [15,17,10],
      [10,9,15],
      [9,6,3],
      [3,16,9],
      [13,8,10],
      [11,12,13],
      [10,17,11],
      [11,13,10],
      [14,15,16],
      [9,16,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.583,-9.367],[9.021,4.497]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.19,0.72],[4.38,6.52,0.65],[7.53,9.68,0.65],[10.69,12.83,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.47,
    sill: false,
    ledge: 3.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-151155-amsterdam",
  name: "Marnixstraat 151–155",
  description: "De gevel aan de waterzijde is circa 14,89 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/29/TMX7316010203-002549/pano_0000_001671/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
