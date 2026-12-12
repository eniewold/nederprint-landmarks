// Westermarkt 60 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571554",
  origin: [120713.28,487544.82],
  groundHeight: 44.33,
  groundSamplePoints: [[-14.2,3.104],[-12.884,5.468],[-15.517,0.739],[-15.118,3.614]],
  groundNapM: 1.34,
  parts: [
  {
    vertices: [
      [-15.652,-2.274,-0.55],
      [-10.386,7.184,-0.55],
      [26.046,-4.928,-0.55],
      [-8.86,-2.67,-0.55],
      [26.046,-4.928,4.407],
      [-10.386,7.184,4.386],
      [-8.86,-2.67,4.404],
      [-15.652,-2.274,4.403],
    ],
    faces: [
      [1,2,3],
      [3,0,1],
      [1,5,2],
      [4,2,5],
      [6,3,2],
      [2,4,6],
      [7,0,3],
      [3,6,7],
      [5,1,0],
      [0,7,5],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-10.388,7.176],[-15.654,-2.282]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.71,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: 4.35,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "westermarkt-60-amsterdam",
  name: "Westermarkt 60",
  description: "De gevel aan de waterzijde is circa 10,83 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_03172/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
