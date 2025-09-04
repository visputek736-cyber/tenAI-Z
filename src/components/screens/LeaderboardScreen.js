// src/screens/LeaderboardScreen.js
import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  ActivityIndicator,
  SafeAreaView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { EvaluationAPI } from '../services/evaluationAPI';
import { ValidationUtils } from '../utils/validation';

const LeaderboardScreen = ({ navigation }) => {
  const [leaderboardData, setLeaderboardData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    loadLeaderboard();
    loadStats();
  }, []);

  const loadLeaderboard = async () => {
    try {
      setLoading(true);
      const response = await EvaluationAPI.fetchLeaderboard();
      if (response.success) {
        setLeaderboardData(response.data);
      } else {
        Alert.alert('Error', 'Failed to load leaderboard data');
      }
    } catch (error) {
      Alert.alert('Network Error', 'Failed to connect to server');
      console.error('Load leaderboard error:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    try {
      const response = await EvaluationAPI.fetchEvaluationStats();
      if (response.success) {
        setStats(response.data);
      }
    } catch (error) {
      console.error('Load stats error:', error);
    }
  };

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await Promise.all([loadLeaderboard(), loadStats()]);
    setRefreshing(false);
  }, []);

  const navigateToEvaluation = (teamId) => {
    navigation.navigate('Evaluation', { teamId });
  };

  const getRankColor = (rank) => {
    switch (rank) {
      case 1: return '#FFD700'; // Gold
      case 2: return '#C0C0C0'; // Silver
      case 3: return '#CD7F32'; // Bronze
      default: return '#007bff';
    }
  };

  const getRankEmoji = (rank) => {
    switch (rank) {
      case 1: return '🥇';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return `${rank}`;
    }
  };

  const renderLeaderboardItem = (item, index) => {
    const isTopThree = item.rank <= 3;
    
    return (
      <TouchableOpacity
        key={item.teamId}
        style={[
          styles.leaderboardItem,
          isTopThree && styles.topThreeItem
        ]}
        onPress={() => navigateToEvaluation(item.teamId)}
      >
        <View style={[styles.rankContainer, { backgroundColor: getRankColor(item.rank) }]}>
          <Text style={styles.rankText}>
            {getRankEmoji(item.rank)}
          </Text>
        </View>

        <View style={styles.teamInfo}>
          <Text style={styles.teamName}>{item.teamName}</Text>
          <Text style={styles.projectName} numberOfLines={2}>
            {item.project}
          </Text>
          <Text style={styles.memberCount}>
            {item.members} members
          </Text>
        </View>

        <View style={styles.scoreInfo}>
          <Text style={styles.averageScore}>
            {item.averageScore}
          </Text>
          <Text style={styles.scoreLabel}>/ {ValidationUtils.getMaxPossibleScore()}</Text>
          <Text style={styles.percentage}>
            {ValidationUtils.calculatePercentage(item.averageScore)}%
          </Text>
          <Text style={styles.evaluationCount}>
            {item.totalEvaluations} evaluation{item.totalEvaluations !== 1 ? 's' : ''}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  const renderStats = () => {
    if (!stats) return null;

    return (
      <View style={styles.statsContainer}>
        <Text style={styles.statsTitle}>Evaluation Statistics</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{stats.totalTeams}</Text>
            <Text style={styles.statLabel}>Total Teams</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{stats.evaluatedTeams}</Text>
            <Text style={styles.statLabel}>Evaluated</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{stats.totalEvaluations}</Text>
            <Text style={styles.statLabel}>Total Evaluations</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{stats.averageScore}</Text>
            <Text style={styles.statLabel}>Average Score</Text>
          </View>
        </View>
      </View>
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#ff6b35" />
          <Text style={styles.loadingText}>Loading leaderboard...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Team Rankings</Text>
        <Text style={styles.headerSubtitle}>Competition Leaderboard</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#ff6b35']}
            tintColor="#ff6b35"
          />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* Statistics