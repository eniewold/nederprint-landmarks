// Kerkstraat 168 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176085",
  origin: [121100.68,486259.64],
  groundHeight: 44.206,
  groundSamplePoints: [[4.702,-0.127],[5.215,2.227],[4.188,-2.482],[5.727,-0.351]],
  groundNapM: 1.216,
  parts: [
  {
    vertices: [
      [-1.744,6.188,-0.55],
      [4.411,4.882,-0.55],
      [2.355,-4.536,-0.55],
      [0.774,-4.19,-0.55],
      [0.3,-6.362,-0.55],
      [-4.306,-5.342,-0.55],
      [2.205,-4.503,-0.55],
      [-3.262,-5.573,-0.55],
      [4.411,4.882,7.72],
      [-1.744,6.188,7.709],
      [2.355,-4.536,7.55],
      [0.3,-6.362,4.405],
      [0.774,-4.19,4.642],
      [-3.262,-5.573,3.947],
      [2.205,-4.503,4.826],
      [2.462,-3.395,7.57],
      [2.462,-3.395,4.949],
      [2.205,-4.503,7.55],
      [-3.262,-5.573,7.502],
      [-4.306,-5.342,7.5],
    ],
    faces: [
      [6,1,2],
      [3,4,7],
      [3,5,0],
      [3,1,6],
      [5,3,7],
      [1,3,0],
      [0,9,1],
      [8,1,9],
      [1,8,10],
      [10,2,1],
      [3,12,11],
      [11,4,3],
      [13,7,4],
      [4,11,13],
      [12,3,6],
      [6,14,12],
      [17,16,14],
      [16,17,15],
      [14,6,2],
      [14,10,17],
      [10,14,2],
      [18,13,16],
      [16,15,18],
      [19,0,5],
      [0,19,9],
      [13,5,7],
      [13,18,19],
      [5,13,19],
      [12,14,16],
      [13,11,12],
      [12,16,13],
      [8,9,15],
      [17,10,15],
      [19,18,9],
      [8,15,10],
      [15,9,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.41,4.869],[-1.745,6.176]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.13,0.653],[5.21,7.03,0.58]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-168-amsterdam",
  name: "Kerkstraat 168 (Amsterdam)",
  description: "Kerkstraat 168 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-21-55_00348/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
