<template>
  <div class="analytics-view">
    <h1>Analytics</h1>
    <div class="analytics-grid">
      <div class="chart-card wide">
        <h4>Page Views</h4>
        <Line v-bind="pageViewsChart" />
      </div>
      <div class="chart-card">
        <h4>Traffic Sources</h4>
        <Doughnut v-bind="trafficChart" />
      </div>
      <div class="chart-card">
        <h4>Device Breakdown</h4>
        <Pie v-bind="deviceChart" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Line, Doughnut, Pie } from 'vue-chartjs'
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement } from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement)

const pageViewsChart = computed(() => ({
  data: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Page Views',
      data: [15000, 18000, 22000, 19000, 25000, 12000, 8000],
      borderColor: '#4A90D9',
      tension: 0.4,
    }]
  },
  options: { responsive: true }
}))

const trafficChart = computed(() => ({
  data: {
    labels: ['Organic', 'Direct', 'Social', 'Referral'],
    datasets: [{
      data: [45, 25, 18, 12],
      backgroundColor: ['#4A90D9', '#50C878', '#FFB347', '#FF6B6B'],
    }]
  },
  options: { responsive: true }
}))

const deviceChart = computed(() => ({
  data: {
    labels: ['Desktop', 'Mobile', 'Tablet'],
    datasets: [{
      data: [55, 35, 10],
      backgroundColor: ['#4A90D9', '#50C878', '#FFB347'],
    }]
  },
  options: { responsive: true }
}))
</script>
