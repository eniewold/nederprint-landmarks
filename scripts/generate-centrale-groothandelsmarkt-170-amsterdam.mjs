// Centrale Groothandelsmarkt 170 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012210511",
  origin: [119372.65,487925.48],
  groundHeight: 43.626,
  groundSamplePoints: [[-8.848,1.764],[-8.053,1.078]],
  groundNapM: 0.636,
  parts: [
  {
    vertices: [
      [-8.444,-17.429,-0.55],
      [-11.262,-4.707,-0.55],
      [5.658,14.91,-0.55],
      [13.566,8.089,-0.55],
      [9.428,11.659,-0.55],
      [-9.902,-10.848,-0.55],
      [-8.444,-17.429,3.316],
      [13.566,8.089,3.208],
      [5.658,14.91,3.262],
      [-11.262,-4.707,3.309],
      [9.428,11.659,5.0],
      [-9.902,-10.848,5.074],
    ],
    faces: [
      [1,3,5],
      [3,0,5],
      [4,1,2],
      [3,1,4],
      [3,7,0],
      [6,0,7],
      [8,2,1],
      [1,9,8],
      [4,10,7],
      [7,3,4],
      [6,5,0],
      [5,6,11],
      [9,1,5],
      [5,11,9],
      [2,8,4],
      [10,4,8],
      [6,7,11],
      [10,11,7],
      [8,9,10],
      [11,10,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-11.261,-4.708],[-8.444,-17.43]],
    margin: 0.24,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,3.05,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.69,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "centrale-groothandelsmarkt-170-amsterdam",
  name: "Centrale Groothandelsmarkt 170",
  description: "De gevel aan de waterzijde is circa 13,03 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/14/TMX7316010203-001952/pano_0000_000273/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
