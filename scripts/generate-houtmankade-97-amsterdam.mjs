// Houtmankade 97 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172631",
  origin: [120761.94,488895.69],
  groundHeight: 44.151,
  groundSamplePoints: [[-6.834,2.872],[-6.294,4.156],[-7.374,1.589],[-7.802,3.28]],
  groundNapM: 1.161,
  parts: [
  {
    vertices: [
      [4.518,-4.921,-0.55],
      [-6.67,-0.214,-0.55],
      [-4.51,4.92,-0.55],
      [6.674,0.214,-0.55],
      [5.543,0.69,-0.55],
      [3.405,-4.453,-0.55],
      [5.543,0.69,16.683],
      [-4.51,4.92,16.605],
      [6.674,0.214,14.464],
      [-6.67,-0.214,16.607],
      [3.405,-4.453,16.686],
      [4.518,-4.921,14.499],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [4,5,1],
      [3,5,4],
      [2,7,4],
      [6,4,7],
      [4,6,8],
      [8,3,4],
      [9,1,5],
      [5,10,9],
      [3,8,0],
      [11,0,8],
      [7,2,1],
      [1,9,7],
      [11,5,0],
      [5,11,10],
      [10,6,9],
      [7,9,6],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.51,4.916],[-6.67,-0.218]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.15,0.72],[4.34,6.48,0.65],[7.49,9.63,0.65],[10.64,12.78,0.65],[13.79,15.93,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.57,
    sill: false,
    ledge: 3.67,
  },
];

await canalBuilding(survey, facades, {
  slug: "houtmankade-97-amsterdam",
  name: "Houtmankade 97",
  description: "De gevel aan de waterzijde is circa 5,57 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/22/TMX7316010203-002538/pano_0000_003802/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
