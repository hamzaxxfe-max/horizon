<template>
  <div class="users-view">
    <div class="users-header">
      <h1>Users</h1>
      <button class="btn-primary">Add User</button>
    </div>
    <div class="users-table">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Joined</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in users" :key="user.id">
            <td>{{ user.name }}</td>
            <td>{{ user.email }}</td>
            <td><span class="badge" :class="user.role">{{ user.role }}</span></td>
            <td><span class="status" :class="user.status">{{ user.status }}</span></td>
            <td>{{ user.joined }}</td>
            <td><button class="icon-btn"><i class="fas fa-ellipsis-v"></i></button></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
const users = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'admin', status: 'active', joined: '2024-01-15' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'user', status: 'active', joined: '2024-02-20' },
  { id: 3, name: 'Carol Davis', email: 'carol@example.com', role: 'user', status: 'inactive', joined: '2024-03-10' },
]
</script>
