// Pand bij Reguliersgracht (178594) in Amsterdam. RD-assen, lokale meters.
// AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178594",
  origin: [121566.29,486161.84],
  groundHeight: 44.501,
  groundSamplePoints: [[-3.434,-0.058],[-3.208,1.486],[-3.66,-1.602],[-4.473,0.094]],
  groundNapM: 1.511,
  source: "AHN",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121560,486155,121573,486169&WIDTH=26&HEIGHT=28&FORMAT=GeoTIFF",
  attribution: "AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour.",
  sourceNote: "Lage garage aan de straatkant en een smalle hogere dakstrook op de aansluiting met de bestaande bebouwing. De loodrechte sprong volgt 3DBAG, de garagedakhoogte AHN6. Laag bijgebouw met een vereenvoudigde toegang.",
  heightCheck: {"delta":[0.04,0.18,0.62],"coverage":1.0,"kind":"AHN6 DSM 0.5 m","count":55,"roofZones":[]},
  courts: 0,
  parts: [
  {
    vertices: [
      [2.4252,-1.9891,5.49],
      [1.2305,3.5753,5.49],
      [0.834,3.4732,5.49],
      [0.834,3.4732,-0.55],
      [1.2305,3.5753,-0.55],
      [2.4252,-1.9891,-0.55],
      [-1.646,2.835,2.41],
      [2.4252,-1.9891,2.41],
      [0.834,3.4732,2.41],
      [-1.646,2.835,-0.55],
      [2.8811,-1.8651,5.49],
      [2.8811,-1.8651,-0.55],
      [-2.55,-3.3422,2.41],
      [-2.55,-3.3422,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,7,8],
      [3,5,9],
      [10,1,0],
      [5,4,11],
      [12,7,6],
      [9,5,13],
      [8,7,2],
      [2,7,0],
      [4,3,1],
      [1,3,8],
      [1,8,2],
      [3,9,8],
      [8,9,6],
      [5,11,7],
      [7,11,0],
      [0,11,10],
      [11,4,10],
      [10,4,1],
      [9,13,6],
      [6,13,12],
      [13,5,12],
      [12,5,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.646,2.835],[-2.55,-3.342]],
    margin: 0.12,
    bays: 1,
    entrance: 0,
    storeys: [[0.1,1.95,0.29634141128100355]],
    depth: 0.14,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-reguliersgracht-178594-amsterdam",
  name: "Pand bij Reguliersgracht (178594)",
  description: "De gevel aan de waterzijde is circa 6,24 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02012/equirectangular/panorama_4000.jpg"],
});
