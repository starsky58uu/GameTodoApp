import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  // 1. 狀態定義 (確保 hp, xp, level 都有定義)
  const [hp, setHp] = useState(80);
  const [xp, setXp] = useState(25);
  const [level, setLevel] = useState(1);

  // 2. 模擬點擊任務的邏輯 (增加一點小功能)
  const handleTaskPress = (taskName: string) => {
    if (xp >= 90) {
      setXp(0);
      setLevel(level + 1);
      alert(`恭喜！完成「${taskName}」，等級提升到 Lv.${level + 1}！`);
    } else {
      setXp(xp + 10);
      // 隨機扣一點血，模擬冒險消耗
      if (hp > 10) setHp(hp - 5);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      
      {/* 個人資訊卡 */}
      <View style={styles.headerCard}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarEmoji}>🧙‍♀️</Text>
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.userName}>趙童星 (Lv.{level})</Text>
          <Text style={styles.studentId}>111319019</Text>
        </View>
      </View>

      {/* 狀態條區塊 */}
      <View style={styles.statsContainer}>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>HP ❤️</Text>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressFillHp, { width: `${hp}%` }]} />
          </View>
          <Text style={styles.statValue}>{hp}/100</Text>
        </View>

        <View style={styles.statRow}>
          <Text style={styles.statLabel}>XP ✨</Text>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressFillXp, { width: `${xp}%` }]} />
          </View>
          <Text style={styles.statValue}>{xp}%</Text>
        </View>
      </View>

      {/* 任務標題 */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>今日任務冒險</Text>
        <TouchableOpacity onPress={() => alert('之後可以新增任務唷！')}>
          <Ionicons name="add-circle" size={28} color="#4A90E2" />
        </TouchableOpacity>
      </View>

      {/* 任務清單 */}
      <View style={styles.todoList}>
        <TouchableOpacity style={styles.todoItem} onPress={() => handleTaskPress('寫 APP 作業')}>
          <Ionicons name="square-outline" size={24} color="#ccc" />
          <Text style={styles.todoText}>完成 APP 課作業第一階段</Text>
          <View style={styles.xpBadge}><Text style={styles.xpBadgeText}>+10 XP</Text></View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.todoItem} onPress={() => handleTaskPress('Subway 打工')}>
          <Ionicons name="square-outline" size={24} color="#ccc" />
          <Text style={styles.todoText}>去 Subway 打工 4 小時</Text>
          <View style={styles.xpBadge}><Text style={styles.xpBadgeText}>+10 XP</Text></View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.todoItem} onPress={() => handleTaskPress('寫小說')}>
          <Ionicons name="square-outline" size={24} color="#ccc" />
          <Text style={styles.todoText}>練習寫小說 500 字</Text>
          <View style={styles.xpBadge}><Text style={styles.xpBadgeText}>+10 XP</Text></View>
        </TouchableOpacity>
      </View>

      <Text style={styles.hint}>試著點擊任務，看看經驗條會不會動！</Text>
    </ScrollView>
  );
}

// 3. 樣式表 (確保所有元件名稱都對應到)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  content: {
    padding: 20,
    paddingTop: 60,
  },
  headerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
    marginBottom: 20,
  },
  avatarCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#E3F2FD',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  avatarEmoji: { fontSize: 30 },
  headerInfo: {
    flex: 1, // 讓文字區域佔滿剩餘空間
  },
  userName: { fontSize: 20, fontWeight: 'bold', color: '#333' },
  studentId: { fontSize: 14, color: '#888', marginTop: 2 },
  
  statsContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 20,
    marginBottom: 25,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  statLabel: { width: 50, fontSize: 14, fontWeight: 'bold' },
  progressBarBg: {
    flex: 1,
    height: 12,
    backgroundColor: '#E0E0E0',
    borderRadius: 6,
    marginHorizontal: 10,
    overflow: 'hidden',
  },
  progressFillHp: { height: '100%', backgroundColor: '#FF5252' },
  progressFillXp: { height: '100%', backgroundColor: '#FFD740' },
  statValue: { width: 50, fontSize: 12, color: '#666', textAlign: 'right' },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#444' },
  
  todoList: { gap: 12 },
  todoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 15,
    borderLeftWidth: 5,
    borderLeftColor: '#4A90E2',
  },
  todoText: { flex: 1, marginLeft: 10, fontSize: 16, color: '#333' },
  xpBadge: {
    backgroundColor: '#FFF9C4',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  xpBadgeText: { fontSize: 12, color: '#FBC02D', fontWeight: 'bold' },
  hint: { textAlign: 'center', color: '#AAA', marginTop: 30, fontSize: 12 },
});