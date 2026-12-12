// Nassaukade 147 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012160273",
  origin: [120031.71,487269.69],
  groundHeight: 43.97,
  groundSamplePoints: [[8.114,-0.447],[8.146,1.366],[8.082,-2.261],[9.164,-0.466]],
  groundNapM: 0.98,
  parts: [
  {
    vertices: [
      [6.7,-4.053,-0.55],
      [-6.496,-3.821,-0.55],
      [-6.348,4.628,-0.55],
      [6.828,3.2,-0.55],
      [-4.732,-3.851,-0.55],
      [-4.816,4.461,-0.55],
      [-4.816,4.461,16.747],
      [-6.348,4.628,16.711],
      [6.828,3.2,17.299],
      [-4.816,4.461,17.789],
      [-4.377,-1.405,17.643],
      [-4.377,-1.405,16.73],
      [-5.498,-3.084,16.695],
      [-5.498,-3.084,17.651],
      [6.7,-4.053,17.146],
      [-6.496,-3.821,16.667],
      [-4.732,-3.851,16.71],
      [-4.732,-3.851,17.604],
    ],
    faces: [
      [5,1,2],
      [4,3,0],
      [1,5,4],
      [3,4,5],
      [2,7,5],
      [6,5,7],
      [6,9,8],
      [3,5,6],
      [6,8,3],
      [13,11,12],
      [11,13,10],
      [3,8,14],
      [14,0,3],
      [15,2,1],
      [2,15,7],
      [15,1,4],
      [4,16,15],
      [17,12,16],
      [12,17,13],
      [16,4,0],
      [16,14,17],
      [14,16,0],
      [10,6,11],
      [6,10,9],
      [14,8,10],
      [13,17,10],
      [9,10,8],
      [14,10,17],
      [15,16,12],
      [6,7,11],
      [12,11,15],
      [7,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.7,-4.05],[6.828,3.203]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.71,0.72],[3.9,5.61,0.65],[6.62,8.34,0.65],[9.35,11.06,0.65],[12.07,13.79,0.65],[14.8,16.51,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 17.15,
    sill: false,
    ledge: 3.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-147-amsterdam",
  name: "Nassaukade 147",
  description: "De gevel aan de waterzijde is circa 7,25 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_01114/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
