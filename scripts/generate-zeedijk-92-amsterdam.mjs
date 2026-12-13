// Zeedijk 92 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177999",
  origin: [121840.04,487481.32],
  groundHeight: 45.019,
  groundSamplePoints: [[5.278,-2.823],[5.038,-3.533],[5.518,-2.113],[6.273,-3.16]],
  groundNapM: 2.029,
  parts: [
  {
    vertices: [
      [4.48,-0.967,-0.55],
      [3.56,-3.727,-0.55],
      [3.52,-3.808,-0.55],
      [-4.542,0.894,-0.55],
      [-3.239,3.806,-0.55],
      [-0.707,2.241,-0.55],
      [-2.104,-0.528,-0.55],
      [4.48,-0.967,12.988],
      [-0.707,2.241,12.05],
      [-0.707,2.241,12.969],
      [-2.104,-0.528,10.387],
      [-2.104,-0.528,12.99],
      [3.52,-3.808,13.01],
      [-4.542,0.894,10.92],
      [-3.239,3.806,12.652],
      [3.56,-3.727,13.009],
    ],
    faces: [
      [6,0,1],
      [1,2,6],
      [5,3,4],
      [0,6,5],
      [3,5,6],
      [8,9,7],
      [0,5,8],
      [8,7,0],
      [11,8,10],
      [8,11,9],
      [10,6,2],
      [10,12,11],
      [12,10,2],
      [10,3,6],
      [3,10,13],
      [13,4,3],
      [4,13,14],
      [1,15,2],
      [12,2,15],
      [0,7,1],
      [15,1,7],
      [4,14,8],
      [8,5,4],
      [11,12,15],
      [7,9,11],
      [11,15,7],
      [13,10,8],
      [8,14,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.519,-3.811],[4.479,-0.971]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.06,0.72],[4.25,6.26,0.65],[7.27,9.29,0.65],[10.3,12.31,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.95,
    sill: false,
    ledge: 3.58,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeedijk-92-amsterdam",
  name: "Zeedijk 92 (Amsterdam)",
  description: "Zeedijk 92 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02853/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005558?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
