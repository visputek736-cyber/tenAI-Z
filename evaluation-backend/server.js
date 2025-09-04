const express = require('express');
const cors = require('cors');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// In-memory database (replace with actual database in production)
let teams = [
  {
    id: 1,
    name: "AI Wizards",
    members: 7,
    project: "MemoryStick: Your Digital Memory Keeper"
  },
  {
    id: 2,
    name: "CircuitBreakers",
    members: 8,
    project: "The AI Interview Simulator"
  }
];

let evaluations = [];
let judges = [
  { id: 1, name: "Judge 1", email: "judge1@example.com" },
  { id: 2, name: "Judge 2", email: "judge2@example.com" }
];

// Evaluation criteria configuration
const evaluationCriteria = [
  { name: "Problem Understanding", minScore: 1, maxScore: 10 },
  { name: "Creativity and Innovation", minScore: 1, maxScore: 10 },
  { name: "Feasibility and Impact", minScore: 1, maxScore: 10 },
  { name: "Presentation and Teamwork", minScore: 1, maxScore: 20 },
  { name: "Technical Implementation", minScore: 1, maxScore: 10 }
];

// Routes

// Get all teams
app.get('/api/teams', (req, res) => {
  res.json({
    success: true,
    data: teams
  });
});

// Get specific team
app.get('/api/teams/:teamId', (req, res) => {
  const team = teams.find(t => t.id === parseInt(req.params.teamId));
  if (!team) {
    return res.status(404).json({
      success: false,
      message: 'Team not found'
    });
  }
  res.json({
    success: true,
    data: team
  });
});

// Get evaluation criteria
app.get('/api/evaluation/criteria', (req, res) => {
  res.json({
    success: true,
    data: evaluationCriteria
  });
});

// Submit evaluation
app.post('/api/evaluation/submit', (req, res) => {
  const { teamId, judgeId, scores, feedback } = req.body;

  // Validation
  if (!teamId || !judgeId || !scores) {
    return res.status(400).json({
      success: false,
      message: 'Team ID, Judge ID, and scores are required'
    });
  }

  // Check if team exists
  const team = teams.find(t => t.id === parseInt(teamId));
  if (!team) {
    return res.status(404).json({
      success: false,
      message: 'Team not found'
    });
  }

  // Check if judge exists
  const judge = judges.find(j => j.id === parseInt(judgeId));
  if (!judge) {
    return res.status(404).json({
      success: false,
      message: 'Judge not found'
    });
  }

  // Validate scores
  const scoreValidation = validateScores(scores);
  if (!scoreValidation.valid) {
    return res.status(400).json({
      success: false,
      message: scoreValidation.message
    });
  }

  // Check if this judge has already evaluated this team
  const existingEvaluation = evaluations.find(
    e => e.teamId === parseInt(teamId) && e.judgeId === parseInt(judgeId)
  );

  const evaluation = {
    id: existingEvaluation ? existingEvaluation.id : evaluations.length + 1,
    teamId: parseInt(teamId),
    judgeId: parseInt(judgeId),
    scores: scores,
    feedback: feedback || '',
    totalScore: calculateTotalScore(scores),
    submittedAt: new Date().toISOString()
  };

  if (existingEvaluation) {
    // Update existing evaluation
    const index = evaluations.findIndex(e => e.id === existingEvaluation.id);
    evaluations[index] = evaluation;
  } else {
    // Create new evaluation
    evaluations.push(evaluation);
  }

  res.json({
    success: true,
    message: 'Evaluation submitted successfully',
    data: evaluation
  });
});

// Get evaluation for specific team and judge
app.get('/api/evaluation/:teamId/:judgeId', (req, res) => {
  const evaluation = evaluations.find(
    e => e.teamId === parseInt(req.params.teamId) && 
         e.judgeId === parseInt(req.params.judgeId)
  );

  if (!evaluation) {
    return res.status(404).json({
      success: false,
      message: 'Evaluation not found'
    });
  }

  res.json({
    success: true,
    data: evaluation
  });
});

// Get leaderboard
app.get('/api/leaderboard', (req, res) => {
  const leaderboard = calculateLeaderboard();
  res.json({
    success: true,
    data: leaderboard
  });
});

// Get detailed evaluations for a team
app.get('/api/team/:teamId/evaluations', (req, res) => {
  const teamEvaluations = evaluations.filter(
    e => e.teamId === parseInt(req.params.teamId)
  );

  const evaluationsWithJudgeInfo = teamEvaluations.map(evaluation => {
    const judge = judges.find(j => j.id === evaluation.judgeId);
    return {
      ...evaluation,
      judgeName: judge ? judge.name : 'Unknown Judge'
    };
  });

  res.json({
    success: true,
    data: evaluationsWithJudgeInfo
  });
});

// Helper Functions

function validateScores(scores) {
  const requiredCriteria = [
    'problemUnderstanding',
    'creativityInnovation', 
    'feasibilityImpact',
    'presentationTeamwork',
    'technicalImplementation'
  ];

  for (let criteria of requiredCriteria) {
    if (!scores[criteria] && scores[criteria] !== 0) {
      return {
        valid: false,
        message: `Score for ${criteria} is required`
      };
    }

    const score = parseInt(scores[criteria]);
    if (isNaN(score)) {
      return {
        valid: false,
        message: `Invalid score for ${criteria}`
      };
    }

    // Validate score ranges
    let maxScore = 10;
    if (criteria === 'presentationTeamwork') {
      maxScore = 20;
    }

    if (score < 1 || score > maxScore) {
      return {
        valid: false,
        message: `Score for ${criteria} must be between 1 and ${maxScore}`
      };
    }
  }

  return { valid: true };
}

function calculateTotalScore(scores) {
  return parseInt(scores.problemUnderstanding) +
         parseInt(scores.creativityInnovation) +
         parseInt(scores.feasibilityImpact) +
         parseInt(scores.presentationTeamwork) +
         parseInt(scores.technicalImplementation);
}

function calculateLeaderboard() {
  // Group evaluations by team
  const teamScores = {};
  
  evaluations.forEach(evaluation => {
    if (!teamScores[evaluation.teamId]) {
      teamScores[evaluation.teamId] = {
        teamId: evaluation.teamId,
        scores: [],
        evaluationCount: 0
      };
    }
    
    teamScores[evaluation.teamId].scores.push(evaluation.totalScore);
    teamScores[evaluation.teamId].evaluationCount++;
  });

  // Calculate average scores and create leaderboard
  const leaderboard = Object.values(teamScores).map(teamScore => {
    const team = teams.find(t => t.id === teamScore.teamId);
    const averageScore = teamScore.scores.reduce((a, b) => a + b, 0) / teamScore.scores.length;
    
    return {
      teamId: teamScore.teamId,
      teamName: team ? team.name : 'Unknown Team',
      project: team ? team.project : 'Unknown Project',
      members: team ? team.members : 0,
      averageScore: Math.round(averageScore * 100) / 100, // Round to 2 decimal places
      totalEvaluations: teamScore.evaluationCount,
      maxPossibleScore: 60, // 10+10+10+20+10
      scorePercentage: Math.round((averageScore / 60) * 100)
    };
  });

  // Sort by average score (highest first)
  leaderboard.sort((a, b) => b.averageScore - a.averageScore);

  // Add rank
  leaderboard.forEach((team, index) => {
    team.rank = index + 1;
  });

  return leaderboard;
}

// Get evaluation statistics
app.get('/api/evaluation/stats', (req, res) => {
  const stats = {
    totalTeams: teams.length,
    totalEvaluations: evaluations.length,
    evaluatedTeams: [...new Set(evaluations.map(e => e.teamId))].length,
    averageScore: evaluations.length > 0 
      ? Math.round((evaluations.reduce((sum, e) => sum + e.totalScore, 0) / evaluations.length) * 100) / 100
      : 0,
    criteriaBreakdown: {}
  };

  // Calculate average for each criteria
  if (evaluations.length > 0) {
    const criteriaList = ['problemUnderstanding', 'creativityInnovation', 'feasibilityImpact', 'presentationTeamwork', 'technicalImplementation'];
    
    criteriaList.forEach(criteria => {
      const total = evaluations.reduce((sum, e) => sum + parseInt(e.scores[criteria]), 0);
      stats.criteriaBreakdown[criteria] = Math.round((total / evaluations.length) * 100) / 100;
    });
  }

  res.json({
    success: true,
    data: stats
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal server error'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;