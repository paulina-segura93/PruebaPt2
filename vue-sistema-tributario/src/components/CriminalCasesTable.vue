<template>
  <section class="cases-section">
    <h3>Casos Penales</h3>
    <div class="table-container">
      <table class="cases-table">
        <thead>
          <tr>
            <th>Número Único</th>
            <th>Tribunal</th>
            <th>RUC</th>
            <th>RIT</th>
            <th>Nombre del Caso</th>
            <th>Instancia</th>
            <th>Fecha de Presentación</th>
            <th>Estado</th>
            <th>Alerta</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="caso in casesStore.criminalCases" :key="caso.id">
            <td>{{ caso.id }}</td>
            <td>{{ caso.court }}</td>
            <td>{{ caso.ruc }}</td>
            <td>{{ caso.rit }}</td>
            <td>
              <RouterLink 
                :to="`/case/${caso.id}`" 
                class="case-link"
              >
                {{ caso.name }}
              </RouterLink>
            </td>
            <td>{{ caso.instance }}</td>
            <td>{{ caso.filingDate }}</td>
            <td>
              <span :class="`status-${caso.status.toLowerCase()}`">
                {{ caso.status }}
              </span>
            </td>
            <td>
              <span :class="`alert-${caso.alertLevel}`">
                {{ caso.alert }}
              </span>
            </td>
            <td>
              <button class="edit-btn" @click="editCase(caso.id)">
                Editar
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script>
import { useCasesStore } from '../stores/casesStore'

export default {
  name: 'CriminalCasesTable',
  setup() {
    const casesStore = useCasesStore()
    
    const editCase = (caseId) => {
      alert(`Funcionalidad de edición para caso ${caseId} en desarrollo`)
    }
    
    return {
      casesStore,
      editCase
    }
  }
}
</script>

<style scoped>
.cases-section {
  margin-bottom: 3rem;
}

.cases-section h3 {
  color: #0064A0;
  font-size: 1.5rem;
  margin-bottom: 1rem;
  text-align: left;
  border-bottom: 2px solid #E6500A;
  padding-bottom: 0.5rem;
}

.table-container {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow-x: auto;
}

.cases-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
}

.cases-table th,
.cases-table td {
  padding: 0.75rem;
  text-align: left;
  border-bottom: 1px solid #E0E0E0;
}

.cases-table th {
  background-color: #0064A0;
  color: white;
  font-weight: bold;
  position: sticky;
  top: 0;
}

.cases-table tr:hover {
  background-color: #F8F9FA;
}

.case-link {
  color: #0064A0;
  text-decoration: none;
  font-weight: bold;
}

.case-link:hover {
  color: #E6500A;
  text-decoration: underline;
}

.status-activo {
  background-color: #00B050;
  color: white;
  padding: 0.25rem 0.5rem;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: bold;
}

.status-pendiente {
  background-color: #FF6600;
  color: white;
  padding: 0.25rem 0.5rem;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: bold;
}

.alert-high {
  background-color: #E6500A;
  color: white;
  padding: 0.25rem 0.5rem;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: bold;
}

.alert-medium {
  background-color: #FF6600;
  color: white;
  padding: 0.25rem 0.5rem;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: bold;
}

.alert-low {
  background-color: #737373;
  color: white;
  padding: 0.25rem 0.5rem;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: bold;
}

.edit-btn {
  background-color: #0F69B4;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.8rem;
  transition: background-color 0.3s;
}

.edit-btn:hover {
  background-color: #0D5BA0;
}
</style>
