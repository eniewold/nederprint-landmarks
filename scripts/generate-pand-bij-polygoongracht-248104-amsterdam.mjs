// Pand bij Polygoongracht (248104) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012248104",
  origin: [128760.27,485393.77],
  groundHeight: 44.489,
  groundSamplePoints: [[-1.574,-1.8],[-2.142,-1.304],[-1.006,-2.297],[-2.265,-2.591]],
  groundNapM: 1.499,
  parts: [
  {
    vertices: [
      [1.822,-0.218,-0.55],
      [0.45,-1.781,-0.55],
      [-1.822,0.205,-0.55],
      [-0.444,1.765,-0.55],
      [0.45,-1.781,3.071],
      [1.822,-0.218,3.093],
      [-0.444,1.765,3.11],
      [-1.822,0.205,3.088],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.821,0.209],[0.45,-1.777]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.4,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-polygoongracht-248104-amsterdam",
  name: "Pand bij Polygoongracht (248104)",
  description: "De gevel aan de waterzijde is circa 3,02 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000608/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
