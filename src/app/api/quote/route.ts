import { NextRequest, NextResponse } from 'next/server';
import { google } from 'googleapis';

export async function POST(req: NextRequest) {
  try {
    // For debugging: Log the environment variables to the server console
    console.log('--- Checking Environment Variables for /api/quote ---');
    console.log('GOOGLE_CLIENT_EMAIL loaded:', !!process.env.GOOGLE_CLIENT_EMAIL);
    console.log('GOOGLE_PRIVATE_KEY loaded:', !!process.env.GOOGLE_PRIVATE_KEY);
    console.log('GOOGLE_QUOTE_SHEET_ID loaded:', !!process.env.GOOGLE_QUOTE_SHEET_ID);
    console.log('----------------------------------------------------');

    // Verify that all required environment variables are loaded
    if (!process.env.GOOGLE_CLIENT_EMAIL || !process.env.GOOGLE_PRIVATE_KEY || !process.env.GOOGLE_QUOTE_SHEET_ID) {
      console.error('Missing Google credentials for Quote form. Please check your .env.local file and restart the server.');
      throw new Error('Server configuration error: Missing Google credentials for Quote form.');
    }

    const body = await req.json();
    const { fullName, email, phone, company, service, description } = body;

    // 1. Authenticate with Google
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_CLIENT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
      },
      scopes: [
        'https://www.googleapis.com/auth/spreadsheets',
      ],
    });

    const sheets = google.sheets({ version: 'v4', auth });

    // 2. Append data to Google Sheet
    const spreadsheetId = process.env.GOOGLE_QUOTE_SHEET_ID;
    const range = 'Sheet1!A:G'; // Adjusted range for 7 columns

    const newRow = [
      new Date().toISOString(),
      fullName,
      email,
      phone,
      company,
      service,
      description,
    ];

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range,
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [newRow],
      },
    });

    return NextResponse.json({ message: 'Quote request submitted successfully!' }, { status: 200 });

  } catch (error) {
    console.error('Error processing quote request:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return NextResponse.json({ message: 'Failed to submit quote request', error: errorMessage }, { status: 500 });
  }
}
