// Kleine Bickersstraat 1–7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176037",
  origin: [121087.86,488740.23],
  groundHeight: 44.562,
  groundSamplePoints: [[0.371,3.929],[2.898,3.691],[-2.157,4.166],[0.469,4.974]],
  groundNapM: 1.572,
  parts: [
  {
    vertices: [
      [5.3,2.113,-0.55],
      [4.81,-3.098,-0.55],
      [-5.332,-2.071,-0.55],
      [-4.81,3.061,-0.55],
      [5.265,1.733,-0.55],
      [4.845,-2.73,-0.55],
      [-5.094,0.262,-0.55],
      [2.899,-0.374,14.09],
      [2.899,-0.374,13.933],
      [2.929,-0.263,13.9],
      [-5.332,-2.071,9.73],
      [4.81,-3.098,9.455],
      [-4.81,3.061,9.578],
      [-5.094,0.262,13.848],
      [-5.094,0.262,14.304],
      [4.845,-2.73,10.104],
      [5.265,1.733,10.19],
      [5.3,2.113,9.549],
    ],
    faces: [
      [3,0,4],
      [2,5,1],
      [5,2,6],
      [6,3,4],
      [5,6,4],
      [8,9,7],
      [11,2,1],
      [2,11,10],
      [12,3,6],
      [13,14,12],
      [12,6,13],
      [4,16,15],
      [15,5,4],
      [0,17,4],
      [16,4,17],
      [5,15,11],
      [11,1,5],
      [10,6,2],
      [6,10,13],
      [7,13,8],
      [13,7,14],
      [3,12,17],
      [17,0,3],
      [16,9,15],
      [8,15,9],
      [8,13,10],
      [8,11,15],
      [11,8,10],
      [9,16,12],
      [14,7,9],
      [17,12,16],
      [14,9,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.3,2.11],[-4.811,3.059]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,3.26,0.595],[4.45,6.6,0.595],[7.61,9.77,0.595]],
    depth: 0.41,
    arch: 0,
    crown: 10.41,
    sill: false,
    ledge: 3.78,
  },
  {
    line: [[4.81,-3.1],[5.3,2.11]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.25,0.568],[4.44,6.59,0.568],[7.6,9.75,0.568]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kleine-bickersstraat-17-amsterdam",
  name: "Kleine Bickersstraat 1–7 (Amsterdam)",
  description: "Kleine Bickersstraat 1–7 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_00156/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004002?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
