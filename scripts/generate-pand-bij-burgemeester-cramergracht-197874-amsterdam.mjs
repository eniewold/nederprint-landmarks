// Pand bij Burgemeester Cramergracht (197874) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012197874",
  origin: [117340.43,487670.72],
  groundHeight: 43.421,
  groundSamplePoints: [[3.234,-0.83],[2.664,-2.998],[3.803,1.339],[4.249,-1.097]],
  groundNapM: 0.431,
  parts: [
  {
    vertices: [
      [-0.78,4.871,-0.55],
      [3.068,3.861,-0.55],
      [0.79,-4.814,-0.55],
      [-3.078,-3.885,-0.55],
      [3.068,3.861,2.852],
      [-0.78,4.871,2.863],
      [0.79,-4.814,2.773],
      [-3.078,-3.885,2.784],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.789,-4.824],[3.067,3.85]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.11,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.067,3.85],[-0.78,4.86]],
    margin: 0.32,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.17,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-burgemeester-cramergracht-197874-amsterdam",
  name: "Pand bij Burgemeester Cramergracht (197874)",
  description: "De gevel aan de waterzijde is circa 8,97 m breed. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001959/pano_0000_000002/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
