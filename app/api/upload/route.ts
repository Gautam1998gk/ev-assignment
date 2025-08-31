import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import convertCsvToJson from 'convert-csv-to-json';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json(
        { error: 'No file uploaded.' },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const csvData = Buffer.from(arrayBuffer).toString('utf-8');

    const tempCsvPath = path.join(process.cwd(), 'temp.csv');
    fs.writeFileSync(tempCsvPath, csvData);

    const jsonData = convertCsvToJson.fieldDelimiter(',').getJsonFromCsv(tempCsvPath);

    const jsonPath = path.join(process.cwd(), 'public', 'data', 'vehicles.json');

    fs.mkdirSync(path.dirname(jsonPath), { recursive: true });

    fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2));

    fs.unlinkSync(tempCsvPath);


    return NextResponse.json(
      { message: 'CSV uploaded and converted to JSON.', path: '/data/vehicles.json' },
      { status: 200 });
  } catch (error) {
    console.error('Error processing the file:', error);
    return NextResponse.json(
      { error: 'Failed to process the file.' },
      { status: 500 }
    );
  }
}
