// ============================================================================
//  units.js - sales data + settings for Building_Viewer.html
//  Keep this file NEXT TO Building_Viewer.html.
// ============================================================================
//
//  HOW A UNIT IS MATCHED TO THE 3D MODEL
//  Each row below is matched to the 3D part whose mesh name contains the same
//  Building / Floor / Unit numbers, e.g. the mesh "Building_02_Floor_03_Unit_07"
//  matches { building: '02', floor: '03', unit: '07' }.
//
//  GOING LIVE WITH GOOGLE SHEETS (later)
//  1. Make a sheet with these column headers in row 1:
//       building, floor, unit, status, price, areaSqft, bedrooms, bathrooms, facing, note
//  2. File > Share > Publish to web > choose the sheet tab > "Comma-separated values (.csv)" > Publish.
//  3. Paste that link into CONFIG.sheetCsvUrl below. Nothing else changes - the sheet replaces UNITS.
//     (status must be: available, reserved or sold)
// ============================================================================

export const CONFIG = {
    projectName: 'Building Rebuild',

    // Inquiry buttons
    whatsappNumber: '8801000000000',   // international format, digits only, no "+"  (SAMPLE - replace)
    email: 'sales@example.com',        // (SAMPLE - replace)

    // Price formatting
    currency: 'BDT',
    locale: 'en-BD',

    // Sun slider: latitude of the project (Dhaka = 23.81). northOffsetDeg rotates the sun around the
    // model if the model's -Z axis is not true north (adjust until sunrise/sunset look right).
    latitude: 23.81,
    northOffsetDeg: 0,

    // true  = any unit that has no row below gets generated DEMO data (flagged "Sample data" in the UI)
    // false = only the units listed below / in the sheet are shown with sales info
    useSampleData: true,

    // Future: published Google Sheet CSV link. Leave '' to use UNITS below.
    sheetCsvUrl: '',

    // Optional: customise the inquiry text. (unit, location) => string
    // inquiryMessage: (u, d) => `Hello, I am interested in ${d.name}. Is it still available?`,
};

// Real rows go here. status: 'available' | 'reserved' | 'sold'
export const UNITS = [
    // { building: '01', floor: '01', unit: '01', status: 'available', price: 7200000, areaSqft: 950,  bedrooms: 2, bathrooms: 2, facing: 'South', note: 'Corner unit' },
    // { building: '01', floor: '01', unit: '02', status: 'reserved',  price: 8100000, areaSqft: 1100, bedrooms: 3, bathrooms: 2, facing: 'East',  note: '' },
    // { building: '01', floor: '02', unit: '03', status: 'sold',      price: 6900000, areaSqft: 900,  bedrooms: 2, bathrooms: 2, facing: 'North', note: '' },
];
