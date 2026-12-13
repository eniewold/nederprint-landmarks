// Valckenierstraat 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181705",
  origin: [122428.64,486098.84],
  groundHeight: 43.287,
  groundSamplePoints: [[-1.113,3.396],[-2.775,2.855],[0.55,3.937],[-1.438,4.394]],
  groundNapM: 0.297,
  parts: [
  {
    vertices: [
      [4.006,-1.017,-0.55],
      [-2.608,-3.217,-0.55],
      [-4.024,1.033,-0.55],
      [2.627,3.198,-0.55],
      [-2.608,-3.217,3.449],
      [4.006,-1.017,3.429],
      [2.627,3.198,3.475],
      [-4.024,1.033,3.496],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.63,3.194],[-4.02,1.03]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.8,0.539]],
    depth: 0.41,
    arch: 0,
    crown: 3.44,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.605,-3.22],[4.009,-1.02]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.76,0.537]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "valckenierstraat-6-amsterdam",
  name: "Valckenierstraat 6 (Amsterdam)",
  description: "Valckenierstraat 6 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02678/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005250?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
