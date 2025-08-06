<template>
  <nav class="main-navigation">
    <RouterLink 
      to="/" 
      class="nav-btn"
      :class="{ active: $route.name === 'Home' }"
    >
      Inicio
    </RouterLink>
    <RouterLink 
      to="/reports" 
      class="nav-btn"
      :class="{ active: $route.name === 'Reports' }"
    >
      Reportes
    </RouterLink>
    <RouterLink 
      to="/settings" 
      class="nav-btn"
      :class="{ active: $route.name === 'Settings' }"
    >
      Configuración
    </RouterLink>
  </nav>
</template>

<script>
export default {
  name: 'NavigationComponent'
}
</script>

<style scoped>
.main-navigation {
  background-color: #737373;
  padding: 0;
  text-align: center;
  display: flex;
  justify-content: center;
}

.nav-btn {
  background-color: transparent;
  color: white;
  border: none;
  padding: 1rem 2rem;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.3s;
  border-bottom: 3px solid transparent;
  text-decoration: none;
  display: inline-block;
}

.nav-btn:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.nav-btn.active {
  background-color: #0064A0;
  border-bottom-color: #E6500A;
}
</style>
