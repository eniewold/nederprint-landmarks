// Pand bij Nieuwe Herengracht (164942) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012164942",
  origin: [122290.32,486652.58],
  groundHeight: 43.736,
  groundSamplePoints: [[-12.978,9.532],[-2.796,18.477],[-23.159,0.587],[-13.671,10.321]],
  groundNapM: 0.746,
  parts: [
  {
    vertices: [
      [-32.448,-9.358,11.149],
      [-27.692,-14.811,11.149],
      [10.418,-17.309,11.149],
      [21.834,-7.279,11.149],
      [22.944,9.676,11.149],
      [8.278,26.421,11.149],
      [8.278,26.421,-0.55],
      [-32.448,-9.358,-0.55],
      [-27.692,-14.811,-0.55],
      [10.418,-17.309,-0.55],
      [21.834,-7.279,-0.55],
      [22.944,9.676,-0.55],
    ],
    faces: [
      [4,5,2],
      [2,3,4],
      [0,1,5],
      [2,5,1],
      [0,5,6],
      [6,7,0],
      [7,8,1],
      [1,0,7],
      [8,9,2],
      [2,1,8],
      [9,10,3],
      [3,2,9],
      [4,3,10],
      [10,11,4],
      [5,4,11],
      [11,6,5],
      [9,11,10],
      [6,9,8],
      [8,7,6],
      [11,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.277,26.408],[-32.45,-9.372]],
    margin: 0.24,
    bays: 18,
    entrance: 9,
    storeys: [[0.53,2.59,0.72],[3.78,5.34,0.65],[6.35,7.9,0.65],[8.91,10.47,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.11,
    sill: false,
    ledge: 3.11,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-nieuwe-herengracht-164942-amsterdam",
  name: "Pand bij Nieuwe Herengracht (164942)",
  description: "De gevel aan de waterzijde is circa 54,21 m breed met een uitstekende daklijst. Het model heeft 18 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/03/18/TMX7316010203-002046/pano_0000_000245/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
