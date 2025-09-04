// src/api/evaluationAPI.js
const API_BASE_URL = 'http://localhost:3000/api';

export const evaluationAPI = {
  async getTeams() {
    try {
      console.log('🔍 Fetching teams from backend...');
      const response = await fetch(`${API_BASE_URL}/teams`);
      const data = await response.json();
      console.log('✅ Teams loaded successfully:', data);
      return data;
    } catch (error) {
      console.error('❌ Error fetching teams:', error);
      return { success: false, error: error.message };
    }
  },

  async submitEvaluation(teamId, judgeId, scores, feedback) {
    try {
      console.log('📤 Submitting evaluation for team:', teamId);
      const evaluationData = {
        teamId,
        judgeId,
        scores,
        feedback
      };
      
      const response = await fetch(`${API_BASE_URL}/evaluation/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(evaluationData)
      });
      
      const data = await response.json();
      console.log('✅ Evaluation submitted:', data);
      return data;
    } catch (error) {
      console.error('❌ Error submitting evaluation:', error);
      return { success: false, error: error.message };
    }
  },

  async getLeaderboard() {
    try {
      console.log('📊 Fetching leaderboard...');
      const response = await fetch(`${API_BASE_URL}/leaderboard`);
      const data = await response.json();
      console.log('🏆 Leaderboard loaded:', data);
      return data;
    } catch (error) {
      console.error('❌ Error fetching leaderboard:', error);
      return { success: false, error: error.message };
    }
  }
};