// Brantasgracht 12 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012093219",
  origin: [123527.97,488017.23],
  groundHeight: 43.645,
  groundSamplePoints: [[6.089,-1.787],[5.785,-2.818],[6.392,-0.756],[7.096,-2.083]],
  groundNapM: 0.655,
  parts: [
  {
    vertices: [
      [-4.639,1.909,-0.55],
      [-3.752,3.35,-0.55],
      [5.403,0.663,-0.55],
      [4.19,-3.461,-0.55],
      [-5.389,-0.649,-0.55],
      [-5.389,-0.649,12.312],
      [4.19,-3.461,12.407],
      [5.403,0.663,12.419],
      [-3.752,3.35,12.328],
      [-4.639,1.909,12.319],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [1,3,0],
      [5,4,3],
      [3,6,5],
      [2,7,6],
      [6,3,2],
      [1,8,2],
      [7,2,8],
      [5,0,4],
      [0,5,9],
      [9,1,0],
      [1,9,8],
      [6,7,8],
      [9,5,6],
      [6,8,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.187,-3.468],[5.4,0.656]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.91,0.72],[4.1,5.97,0.65],[6.98,8.85,0.65],[9.86,11.73,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.37,
    sill: false,
    ledge: 3.43,
  },
];

await canalBuilding(survey, facades, {
  slug: "brantasgracht-12-amsterdam",
  name: "Brantasgracht 12",
  description: "De gevel aan de waterzijde is circa 4,3 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02467/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
