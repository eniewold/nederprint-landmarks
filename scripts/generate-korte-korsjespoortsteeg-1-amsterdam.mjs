// Korte Korsjespoortsteeg 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171001",
  origin: [121348.02,487773.68],
  groundHeight: 43.721,
  groundSamplePoints: [[1.271,3.674],[2.603,3.218],[-0.062,4.13],[1.611,4.668]],
  groundNapM: 0.731,
  parts: [
  {
    vertices: [
      [-1.83,3.294,-0.55],
      [3.541,1.604,-0.55],
      [2.051,-3.302,-0.55],
      [-3.714,-1.552,-0.55],
      [3.541,1.604,14.06],
      [-1.83,3.294,13.928],
      [2.051,-3.302,14.165],
      [-3.714,-1.552,14.026],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.498,1.485],[-1.831,3.309]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.82,0.604],[4.9,7.09,0.58],[7.99,10.19,0.58],[11.09,13.28,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 13.92,
    sill: true,
    ledge: 4.34,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-korsjespoortsteeg-1-amsterdam",
  name: "Korte Korsjespoortsteeg 1 (Amsterdam)",
  description: "Korte Korsjespoortsteeg 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01120/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004078?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
