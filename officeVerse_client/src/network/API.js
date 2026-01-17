/*
export async function registerPlayer(name, roomId) {
  const res = await fetch(
    `http://localhost:8080/auth/register?name=${name}&roomId=${roomId}`,
    { method: "POST" }
  );
  return res.json();
}
*/
import { NETWORK_CONFIG } from '../utils/constants.js';

/**
 * REST API Client for OfficeVerse
 * Handles all HTTP requests to Spring Boot backend
 */
class API {
  constructor() {
    this.baseURL = NETWORK_CONFIG.API_URL;
    this.token = null;
  }

  /**
   * Set authentication token
   */
  setToken(token) {
    this.token = token;
  }

  /**
   * Generic request method
   */
  async request(endpoint, options = {}) {
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    };

    // Add auth token if available
    if (this.token) {
      config.headers['Authorization'] = `Bearer ${this.token}`;
    }

    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, config);

      if (!response.ok) {
        throw new Error('Failed to join meeting');
      }

      const data = await response.json();
      return data.joinUrl;
    } catch (error) {
      console.error('Failed to join meeting:', error);
      throw error;
    }
  }

  /**
   * End a meeting
   */
  async endMeeting(meetingId) {
    try {
      const response = await fetch(`${this.baseURL}/api/meetings/${meetingId}/end`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error('Failed to end meeting');
      }

      return await response.json();
    } catch (error) {
      console.error('Failed to end meeting:', error);
      throw error;
    }
  }

  /**
   * Get meeting information
   */
  async getMeetingInfo(meetingId) {
    try {
      const response = await fetch(`${this.baseURL}/api/meetings/${meetingId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error('Failed to get meeting info');
      }

      return await response.json();
    } catch (error) {
      console.error('Failed to get meeting info:', error);
      throw error;
    }
  }

  /**
   * Get active meetings in a room
   */
  async getActiveMeetings(roomId) {
    try {
      const response = await fetch(`${this.baseURL}/api/meetings/room/${roomId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error('Failed to get active meetings');
      }

      return await response.json();
    } catch (error) {
      console.error('Failed to get active meetings:', error);
      return [];
    }
  }
}

export default new GoogleMeetAPI();
