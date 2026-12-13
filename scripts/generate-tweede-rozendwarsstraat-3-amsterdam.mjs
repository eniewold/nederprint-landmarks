// Tweede Rozendwarsstraat 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175006",
  origin: [120368.74,487314.24],
  groundHeight: 43.451,
  groundSamplePoints: [[-3.9,-1.489],[-4.473,0.004],[-3.327,-2.982],[-4.881,-1.865]],
  groundNapM: 0.461,
  parts: [
  {
    vertices: [
      [-1.493,-4.005,-0.55],
      [-3.786,1.967,-0.55],
      [1.446,3.975,-0.55],
      [2.362,1.721,-0.55],
      [3.819,-1.965,-0.55],
      [1.137,-2.996,-0.55],
      [-0.992,3.04,-0.55],
      [1.137,-2.996,12.686],
      [1.137,-2.996,12.378],
      [-0.992,3.04,12.347],
      [-0.992,3.04,12.776],
      [-3.786,1.967,9.542],
      [1.446,3.975,12.15],
      [2.362,1.721,12.153],
      [-1.493,-4.005,9.64],
      [3.819,-1.965,12.16],
    ],
    faces: [
      [1,5,0],
      [5,1,6],
      [6,2,3],
      [5,3,4],
      [5,6,3],
      [9,10,7],
      [7,8,9],
      [1,11,6],
      [9,6,11],
      [10,9,11],
      [6,9,12],
      [12,2,6],
      [2,12,3],
      [13,3,12],
      [11,1,0],
      [0,14,11],
      [3,13,4],
      [15,4,13],
      [14,0,5],
      [8,7,14],
      [14,5,8],
      [15,5,4],
      [5,15,8],
      [11,7,10],
      [7,11,14],
      [12,9,13],
      [15,13,8],
      [9,8,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.786,1.981],[-1.494,-3.992]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.43,0.659],[4.19,6.25,0.65],[7.14,9.2,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 10.1,
    sill: false,
    ledge: 3.67,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-rozendwarsstraat-3-amsterdam",
  name: "Tweede Rozendwarsstraat 3 (Amsterdam)",
  description: "Tweede Rozendwarsstraat 3 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01389/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002594?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
