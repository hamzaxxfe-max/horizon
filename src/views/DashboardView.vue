<template>
  <div class="dashboard-view">
    <div class="stats-grid">
      <div v-for="stat in stats" :key="stat.label" class="stat-card">
        <div class="stat-icon" :style="{ background: stat.color + '20' }">
          <i :class="stat.icon" :style="{ color: stat.color }"></i>
        </div>
        <div class="stat-info">
          <h3>{{ stat.value }}</h3>
          <p>{{ stat.label }}</p>
          <span :class="stat.trend > 0 ? 'up' : 'down'">
            {{ Math.abs(stat.trend) }}% vs last month
          </span>
        </div>
      </div>
    </div>
    
    <div class="charts-grid">
      <div class="chart-card">
        <h4>Revenue Overview</h4>
        <Line v-bind="revenueChart" />
      </div>
      <div class="chart-card">
        <h4>User Growth</h4>
        <Bar v-bind="userChart" />
      </div>
    </div>
    
    <div class="activity-section">
      <h4>Recent Activity</h4>
      <div v-for="activity in recentActivity" :key="activity.id" class="activity-item">
        <div class="activity-dot" :style="{ background: activity.color }"></div>
        <div class="activity-content">
          <p>{{ activity.text }}</p>
          <small>{{ activity.time }}</small>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Line, Bar } from 'vue-chartjs'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend } from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend)

const stats = [
  { label: 'Total Users', value: '12,847', icon: 'fas fa-users', color: '#4A90D9', trend: 12 },
  { label: 'Revenue', value: ',295', icon: 'fas fa-dollar-sign', color: '#50C878', trend: 8 },
  { label: 'Active Sessions', value: '1,423', icon: 'fas fa-chart-line', color: '#FF6B6B', trend: -3 },
  { label: 'Conversion Rate', value: '3.24%', icon: 'fas fa-percentage', color: '#FFB347', trend: 5 },
]

const revenueChart = computed(() => ({
  data: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Revenue',
      data: [30000, 35000, 42000, 38000, 45000, 48295],
      borderColor: '#4A90D9',
      backgroundColor: 'rgba(74, 144, 217, 0.1)',
      fill: true,
    }]
  },
  options: { responsive: true, maintainAspectRatio: false }
}))

const userChart = computed(() => ({
  data: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'New Users',
      data: [1200, 1900, 2300, 2800, 3200, 3447],
      backgroundColor: '#50C878',
    }]
  },
  options: { responsive: true, maintainAspectRatio: false }
}))

const recentActivity = [
  { id: 1, text: 'New user registered', time: '2 min ago', color: '#4A90D9' },
  { id: 2, text: 'Order #1234 completed', time: '15 min ago', color: '#50C878' },
  { id: 3, text: 'Server load spike detected', time: '1 hour ago', color: '#FF6B6B' },
]
</script>
