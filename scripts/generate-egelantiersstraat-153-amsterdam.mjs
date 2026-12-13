// Egelantiersstraat 153 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174623",
  origin: [120378.23,487670.87],
  groundHeight: 43.381,
  groundSamplePoints: [[-2.416,6.445],[-1.243,6.823],[-3.589,6.066],[-2.739,7.444]],
  groundNapM: 0.391,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [-1.4357,-3.8966,11.8357],
      [3.3046,-2.4811,11.8084],
      [0.3043,5.9292,11.5634],
      [0.3043,5.9292,-0.55],
      [3.3046,-2.4811,-0.55],
      [-1.4357,-3.8966,-0.55],
      [-4.3921,4.4157,11.595],
      [-4.3921,4.4157,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,5,6],
      [6,5,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.344,5.917],[-4.347,4.403]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.25,3.92,0.536],[5.0,7.36,0.536],[8.26,10.62,0.536]],
    depth: 0.41,
    arch: 0,
    crown: 11.54,
    sill: true,
    ledge: 4.72,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersstraat-153-amsterdam",
  name: "Egelantiersstraat 153 (Amsterdam)",
  description: "Egelantiersstraat 153 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00806/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002804?volgnummer=2","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
