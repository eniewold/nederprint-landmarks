// Pand bij Zoutkeetsgracht (177387) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177387",
  origin: [120936.39,489010.56],
  groundHeight: 43.203,
  groundSamplePoints: [[-3.2,11.188],[5.083,5.574]],
  groundNapM: 0.213,
  parts: [
  {
    vertices: [
      [4.337,-0.855,-0.55],
      [5.195,-9.624,-0.55],
      [-3.289,-10.422,-0.55],
      [-5.173,9.641,-0.55],
      [3.254,10.472,-0.55],
      [3.514,-9.782,-0.55],
      [-0.712,-10.179,-0.55],
      [-2.703,9.884,-0.55],
      [1.589,10.307,-0.55],
      [-5.173,9.641,4.155],
      [-3.289,-10.422,4.076],
      [-0.712,-10.179,5.632],
      [4.337,-0.855,4.071],
      [3.254,10.472,4.075],
      [5.195,-9.624,4.054],
      [1.589,10.307,5.319],
      [-2.703,9.884,5.647],
      [3.514,-9.782,5.31],
    ],
    faces: [
      [0,2,3],
      [8,4,0],
      [0,1,5],
      [2,0,6],
      [7,8,0],
      [6,0,5],
      [3,7,0],
      [10,3,2],
      [3,10,9],
      [10,2,6],
      [6,11,10],
      [4,13,12],
      [12,0,4],
      [0,12,14],
      [14,1,0],
      [8,15,13],
      [13,4,8],
      [3,9,7],
      [16,7,9],
      [14,5,1],
      [5,14,17],
      [7,16,15],
      [15,8,7],
      [17,6,5],
      [6,17,11],
      [9,10,16],
      [11,16,10],
      [12,13,15],
      [17,14,12],
      [12,15,17],
      [17,15,11],
      [16,11,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.254,10.468],[-5.174,9.637]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,4.03,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.67,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-zoutkeetsgracht-177387-amsterdam",
  name: "Pand bij Zoutkeetsgracht (177387)",
  description: "De gevel aan de waterzijde is circa 8,47 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000132/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
