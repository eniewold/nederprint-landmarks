// Houtmankade 329 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012225520",
  origin: [120655.53,488789.12],
  groundHeight: 43.562,
  groundSamplePoints: [[2.467,-1.457],[3.03,-0.478],[1.905,-2.436]],
  groundNapM: 0.572,
  parts: [
  {
    vertices: [
      [0.173,-2.739,-0.55],
      [-2.391,-1.105,-0.55],
      [-0.209,2.69,-0.55],
      [2.423,1.177,-0.55],
      [-2.391,-1.105,2.773],
      [0.173,-2.739,2.768],
      [2.423,1.177,2.789],
      [-0.209,2.69,2.794],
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
    line: [[0.172,-2.742],[2.422,1.174]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.09,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "houtmankade-329-amsterdam",
  name: "Houtmankade 329",
  description: "De gevel aan de waterzijde is circa 4,52 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/14/TMX7316010203-001951/pano_0000_000249/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
