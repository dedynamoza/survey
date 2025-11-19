import { FormData } from '../types';

/**
 * Simulates sending data to Google Sheets via Google Apps Script.
 * In a real scenario, you would deploy a Google Apps Script as a Web App
 * and POST the JSON data to that URL.
 */
export const submitToGoogleSheet = async (data: FormData): Promise<boolean> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  // MOCK: Log the data that would be sent
  console.log("Submitting to Google Sheets...", {
    timestamp: new Date().toISOString(),
    ...data
  });

  // In production:
  // const response = await fetch('YOUR_GOOGLE_APPS_SCRIPT_URL', {
  //   method: 'POST',
  //   mode: 'no-cors', // Important for Google Apps Script
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(data)
  // });

  return true; 
};
