// Makerskade 1198–1218 in Amsterdam. RD-assen, lokale meters.
// AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100100092256",
  origin: [129916.57,485054.24],
  groundHeight: 45.559,
  groundSamplePoints: [[-6.575,-3.292],[-7.886,-0.679],[-5.264,-5.905],[-7.513,-3.763]],
  groundNapM: 2.569,
  source: "AHN",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=129905,485043,129928,485066&WIDTH=46&HEIGHT=46&FORMAT=GeoTIFF",
  attribution: "AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.",
  sourceNote: "Dakvlakken op basis van de hoogtezones van het AHN6-oppervlaktemodel binnen het huidige BAG-pand. De hoogten zijn per zone benaderd. Kleine installaties en losse meetpieken zijn weggelaten.",
  heightCheck: {"delta":[0.07,0.12,0.15],"coverage":1.0,"kind":"AHN6 DSM 0.5 m","count":451,"roofZones":[[9.59,140.4]]},
  courts: 0,
  parts: [
  {
    vertices: [
      [7.992,-2.532,9.5946],
      [2.759,7.915,9.5946],
      [-2.746,-7.913,9.5946],
      [-2.746,-7.913,-0.55],
      [2.759,7.915,-0.55],
      [7.992,-2.532,-0.55],
      [-7.99,2.539,9.5946],
      [-7.99,2.539,-0.55],
    ],
    faces: [
      [0,1,2],
      [6,2,1],
      [6,3,2],
      [3,5,2],
      [2,5,0],
      [5,4,0],
      [0,4,1],
      [4,7,1],
      [1,7,6],
      [7,3,6],
      [4,3,7],
      [3,4,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.99,2.539],[-2.746,-7.913]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.97,0.72],[4.16,6.03,0.65],[7.04,8.91,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.55,
    sill: false,
    ledge: 3.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "makerskade-11981218-amsterdam",
  name: "Makerskade 1198–1218",
  description: "De gevel aan de waterzijde is circa 11,69 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0"],
});
