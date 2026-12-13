// Binnen Brouwersstraat 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180011",
  origin: [121212.92,488167.22],
  groundHeight: 45.216,
  groundSamplePoints: [[-4.466,1.955],[-3.871,3.011],[-5.062,0.899],[-5.381,2.471]],
  groundNapM: 2.226,
  parts: [
  {
    vertices: [
      [-4.479,-0.826,-0.55],
      [-2.335,2.977,-0.55],
      [-2.195,2.92,-0.55],
      [-1.969,3.348,-0.55],
      [4.278,0.946,-0.55],
      [2.353,-3.455,-0.55],
      [-3.145,1.541,-0.55],
      [3.402,-1.057,-0.55],
      [-4.479,-0.826,6.771],
      [2.353,-3.455,6.923],
      [3.402,-1.057,10.591],
      [-3.145,1.541,10.548],
      [4.278,0.946,7.529],
      [-1.969,3.348,7.587],
      [-2.195,2.92,8.261],
      [-2.335,2.977,8.258],
    ],
    faces: [
      [2,6,1],
      [2,3,4],
      [6,7,5],
      [6,5,0],
      [7,2,4],
      [7,6,2],
      [8,0,5],
      [5,9,8],
      [7,10,9],
      [9,5,7],
      [8,6,0],
      [6,8,11],
      [3,13,12],
      [12,4,3],
      [13,3,2],
      [2,14,13],
      [4,12,7],
      [10,7,12],
      [15,1,6],
      [6,11,15],
      [1,15,2],
      [14,2,15],
      [11,8,9],
      [9,10,11],
      [12,13,10],
      [11,10,14],
      [14,15,11],
      [14,10,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.1,3.404],[-4.481,-0.82]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.76,3.02,0.526],[4.14,5.48,0.526],[6.38,7.71,0.526]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.07,
    sill: true,
    ledge: 3.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-brouwersstraat-3-amsterdam",
  name: "Binnen Brouwersstraat 3 (Amsterdam)",
  description: "Binnen Brouwersstraat 3 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02547/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002940?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
