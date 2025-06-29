import { NextResponse } from 'next/server';
import { GoogleSpreadsheet } from 'google-spreadsheet';
import { JWT } from 'google-auth-library';

export async function POST(request: Request) {
  // Parse FormData from the request instead of JSON
  const formData = await request.formData();
  const fullName = formData.get('fullName') as string;
  const email = formData.get('email') as string;
  const phone = formData.get('phone') as string;
  const subject = formData.get('subject') as string;
  const message = formData.get('message') as string;

  // Use the same standardized environment variables as the quote form
  const { GOOGLE_SHEET_ID, GOOGLE_CLIENT_EMAIL, GOOGLE_PRIVATE_KEY } = process.env;

  if (!GOOGLE_SHEET_ID || !GOOGLE_CLIENT_EMAIL || !GOOGLE_PRIVATE_KEY) {
    return NextResponse.json(
      { error: 'Google credentials are not set in the environment variables.' },
      { status: 500 }
    );
  }

  try {
    // Authenticate using the standardized variables
    const serviceAccountAuth = new JWT({
      email: GOOGLE_CLIENT_EMAIL,
      key: GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const doc = new GoogleSpreadsheet(GOOGLE_SHEET_ID, serviceAccountAuth);

    await doc.loadInfo(); // loads document properties and worksheets

    const sheet = doc.sheetsByIndex[0]; // or use doc.sheetsById[id] or doc.sheetsByTitle[title]
    const newRow = { 
      Timestamp: new Date().toLocaleString('en-US', { timeZone: 'Africa/Nairobi' }),
      Name: fullName,
      Email: email,
      Phone: phone,
      Subject: subject,
      Message: message,
    };
    await sheet.addRow(newRow);

    return NextResponse.json({ message: 'Your message has been sent successfully!' });
  } catch (error) {
    console.error('Error submitting form to Google Sheets:', error);
    return NextResponse.json(
      { error: 'Failed to submit form.' },
      { status: 500 }
    );
  }
}