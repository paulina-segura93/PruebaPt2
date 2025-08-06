<template>
  <header class="main-header">
    <div class="header-container">
      <h1 class="system-title">Sistema de Gestión de Casos Tributarios</h1>
      <div class="user-info">
        <span class="user-name">{{ casesStore.currentUser.name }}</span>
        <span class="user-profile">{{ casesStore.currentUser.profile }}</span>
        <button class="logout-btn" @click="logout">Cerrar Sesión</button>
      </div>
    </div>
  </header>
</template>

<script>
import { useCasesStore } from '../stores/casesStore'

export default {
  name: 'HeaderComponent',
  setup() {
    const casesStore = useCasesStore()
    
    const logout = () => {
      if (confirm('¿Está seguro que desea cerrar sesión?')) {
        alert('Cerrando sesión...')
        // Aquí iría la lógica de logout real
        location.reload()
      }
    }
    
    return {
      casesStore,
      logout
    }
  }
}
</script>

<style scoped>
.main-header {
  background-color: #0064A0;
  color: white;
  padding: 1rem 0;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.header-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.system-title {
  font-size: 1.8rem;
  font-weight: bold;
  text-align: left;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 1rem;
  text-align: left;
}

.user-name {
  font-weight: bold;
  font-size: 1rem;
}

.user-profile {
  font-size: 0.9rem;
  color: #E6E6E6;
}

.logout-btn {
  background-color: #E6500A;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: background-color 0.3s;
}

.logout-btn:hover {
  background-color: #CC4700;
}

@media (max-width: 768px) {
  .header-container {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
}
</style>
