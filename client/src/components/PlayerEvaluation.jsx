import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Target, TrendingUp, Users, Calendar, Star, Award, Activity } from 'lucide-react';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://rising-academy-backend-7.onrender.com/api';

const PlayerEvaluation = ({ onClose }) => {
  const [evaluationData, setEvaluationData] = useState({
    height: '',
    points_per_game: '',
    age: '',
    experience_years: ''
  });
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluationResult, setEvaluationResult] = useState(null);

  const handleChange = (e) => {
    setEvaluationData({
      ...evaluationData,
      [e.target.name]: e.target.value
    });
  };

  const handleEvaluate = async (e) => {
    e.preventDefault();
    setIsEvaluating(true);

    try {
      const response = await axios.post(`${API_BASE_URL}/players/evaluate`, evaluationData);
      setEvaluationResult(response.data);
    } catch (error) {
      console.error('Evaluation error:', error);
      alert('Evaluation failed. Please try again.');
    } finally {
      setIsEvaluating(false);
    }
  };

  const getSkillLevelColor = (level) => {
    const colors = {
      'Beginner': 'text-green-400',
      'Intermediate': 'text-yellow-400',
      'Advanced': 'text-orange-400',
      'Elite': 'text-red-400'
    };
    return colors[level] || 'text-gray-400';
  };

  return (
    <div className="min-h-screen bg-basketball-dark imigongo-pattern py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div className="flex items-center space-x-3">
            <Target className="w-8 h-8 text-basketball-orange" />
            <h1 className="kinetic-text text-3xl md:text-4xl text-basketball-orange">PLAYER EVALUATION DASHBOARD</h1>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
        </motion.div>

        {!evaluationResult ? (
          /* Evaluation Form */
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="grid md:grid-cols-2 gap-8"
          >
            <div className="glass-effect rounded-2xl p-8">
              <h2 className="kinetic-text text-2xl text-white mb-6">PLAYER STATISTICS</h2>
              <form onSubmit={handleEvaluate} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-white font-semibold">Height (cm)</label>
                  <input
                    type="number"
                    name="height"
                    value={evaluationData.height}
                    onChange={handleChange}
                    required
                    min="120"
                    max="220"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-basketball-orange focus:outline-none transition-colors"
                    placeholder="Enter height in cm"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-white font-semibold">Points Per Game</label>
                  <input
                    type="number"
                    name="points_per_game"
                    value={evaluationData.points_per_game}
                    onChange={handleChange}
                    required
                    min="0"
                    max="50"
                    step="0.1"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-basketball-orange focus:outline-none transition-colors"
                    placeholder="Average points per game"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-white font-semibold">Age</label>
                  <input
                    type="number"
                    name="age"
                    value={evaluationData.age}
                    onChange={handleChange}
                    required
                    min="8"
                    max="25"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-basketball-orange focus:outline-none transition-colors"
                    placeholder="Current age"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-white font-semibold">Years of Experience (Optional)</label>
                  <input
                    type="number"
                    name="experience_years"
                    value={evaluationData.experience_years}
                    onChange={handleChange}
                    min="0"
                    max="20"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-basketball-orange focus:outline-none transition-colors"
                    placeholder="Years playing basketball"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isEvaluating}
                  className="w-full py-4 gradient-orange text-black font-bold rounded-lg transform transition-all duration-300 hover:scale-105 hover:shadow-2xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isEvaluating ? 'ANALYZING...' : 'GENERATE EVALUATION'}
                </button>
              </form>
            </div>

            <div className="glass-effect rounded-2xl p-8">
              <h2 className="kinetic-text text-2xl text-white mb-6">EVALUATION CRITERIA</h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Activity className="w-5 h-5 text-basketball-orange mt-1" />
                  <div>
                    <h3 className="text-white font-semibold">Physical Attributes</h3>
                    <p className="text-gray-400 text-sm">Height and physical development appropriate for position</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <TrendingUp className="w-5 h-5 text-basketball-orange mt-1" />
                  <div>
                    <h3 className="text-white font-semibold">Scoring Ability</h3>
                    <p className="text-gray-400 text-sm">Points per game indicates offensive contribution level</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Calendar className="w-5 h-5 text-basketball-orange mt-1" />
                  <div>
                    <h3 className="text-white font-semibold">Age-Appropriate Development</h3>
                    <p className="text-gray-400 text-sm">Skills assessed relative to age and experience level</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Award className="w-5 h-5 text-basketball-orange mt-1" />
                  <div>
                    <h3 className="text-white font-semibold">Experience Factor</h3>
                    <p className="text-gray-400 text-sm">Years of playing experience influences placement</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          /* Evaluation Results */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Player Profile */}
            <div className="glass-effect rounded-2xl p-8">
              <h2 className="kinetic-text text-2xl text-white mb-6">PLAYER PROFILE</h2>
              <div className="grid md:grid-cols-4 gap-6">
                <div className="text-center">
                  <p className="text-gray-400 text-sm mb-1">Height</p>
                  <p className="kinetic-text text-2xl text-basketball-orange">{evaluationResult.player_profile.height}cm</p>
                </div>
                <div className="text-center">
                  <p className="text-gray-400 text-sm mb-1">PPG</p>
                  <p className="kinetic-text text-2xl text-basketball-orange">{evaluationResult.player_profile.points_per_game}</p>
                </div>
                <div className="text-center">
                  <p className="text-gray-400 text-sm mb-1">Age</p>
                  <p className="kinetic-text text-2xl text-basketball-orange">{evaluationResult.player_profile.age}</p>
                </div>
                <div className="text-center">
                  <p className="text-gray-400 text-sm mb-1">Experience</p>
                  <p className="kinetic-text text-2xl text-basketball-orange">{evaluationResult.player_profile.experience_years}y</p>
                </div>
              </div>
            </div>

            {/* Recommendation */}
            <div className="glass-effect rounded-2xl p-8">
              <h2 className="kinetic-text text-2xl text-white mb-6">AI RECOMMENDATION</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-white font-semibold mb-3">Recommended Training Group</h3>
                  <p className={`kinetic-text text-3xl mb-4 ${getSkillLevelColor(evaluationResult.recommendation.recommended_group)}`}>
                    {evaluationResult.recommendation.recommended_group}
                  </p>
                  
                  <h3 className="text-white font-semibold mb-3">Suggested Positions</h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {evaluationResult.recommendation.suggested_positions.map((position, index) => (
                      <span key={index} className="px-3 py-1 bg-basketball-orange/20 border border-basketball-orange rounded-full text-sm text-basketball-orange">
                        {position}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-white font-semibold mb-3">Skill Assessment</h3>
                  <p className="text-gray-300 mb-4">{evaluationResult.recommendation.skill_assessment}</p>
                  
                  <h3 className="text-white font-semibold mb-3">Next Steps</h3>
                  <ul className="space-y-2">
                    {evaluationResult.recommendation.next_steps.map((step, index) => (
                      <li key={index} className="flex items-center space-x-2 text-gray-300">
                        <Star className="w-4 h-4 text-basketball-orange" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Available Sessions */}
            <div className="glass-effect rounded-2xl p-8">
              <h2 className="kinetic-text text-2xl text-white mb-6">AVAILABLE TRAINING SESSIONS</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {evaluationResult.available_sessions.map((session, index) => (
                  <motion.div
                    key={session.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white/5 rounded-lg p-6 border border-white/10"
                  >
                    <h3 className="kinetic-text text-lg text-basketball-orange mb-2">{session.session_name}</h3>
                    <p className="text-gray-400 text-sm mb-1">{session.location}</p>
                    <p className="text-gray-400 text-sm mb-2">Coach: {session.coach_name}</p>
                    <p className="text-gray-400 text-xs">
                      {new Date(session.start_time).toLocaleDateString()} at {new Date(session.start_time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setEvaluationResult(null)}
                className="flex-1 py-4 border-2 border-basketball-orange text-basketball-orange font-bold rounded-lg transform transition-all duration-300 hover:scale-105 hover:bg-basketball-orange hover:text-black"
              >
                NEW EVALUATION
              </button>
              <button
                onClick={onClose}
                className="flex-1 py-4 gradient-orange text-black font-bold rounded-lg transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                JOIN TRAINING PROGRAM
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default PlayerEvaluation;
