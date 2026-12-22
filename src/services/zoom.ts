// @ts-ignore
import { ZoomMtg } from '@zoom/videosdk';

interface ZoomConfig {
  apiKey: string;
  apiSecret: string;
  meetingNumber: string;
  userName: string;
  userEmail: string;
  passWord: string;
}

interface ZoomError {
  message: string;
  code: number;
}

export const generateSignature = async (meetingNumber: string, role: number) => {
  try {
    const response = await fetch('/api/generate-signature', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        meetingNumber,
        role,
      }),
    });
    const data = await response.json();
    return data.signature;
  } catch (error) {
    console.error('Error generating signature:', error);
    throw error;
  }
};

export const joinMeeting = async (config: ZoomConfig) => {
  try {
    const signature = await generateSignature(config.meetingNumber, 0);
    
    ZoomMtg.init({
      leaveUrl: window.location.origin,
      success: () => {
        ZoomMtg.join({
          signature,
          meetingNumber: config.meetingNumber,
          userName: config.userName,
          apiKey: config.apiKey,
          userEmail: config.userEmail,
          passWord: config.passWord,
          success: () => {
            console.log('Successfully joined meeting');
          },
          error: (error: ZoomError) => {
            console.error('Error joining meeting:', error);
          },
        });
      },
      error: (error: ZoomError) => {
        console.error('Error initializing Zoom:', error);
      },
    });
  } catch (error) {
    console.error('Error joining meeting:', error);
    throw error;
  }
};

export const createMeeting = async (topic: string, startTime: string) => {
  try {
    const response = await fetch('/api/create-meeting', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        topic,
        startTime,
      }),
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error creating meeting:', error);
    throw error;
  }
}; 