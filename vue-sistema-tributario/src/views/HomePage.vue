<template>
  <div class="home-page">
    <!-- Page Header -->
    <div class="page-header">
      <h2>Casos Tributarios</h2>
      <div class="action-buttons">
        <button class="add-btn" @click="showAddCaseModal('criminal')">
          Agregar Caso Penal
        </button>
        <button class="add-btn" @click="showAddCaseModal('civil')">
          Agregar Caso Civil
        </button>
      </div>
    </div>

    <!-- Criminal Cases Table -->
    <CriminalCasesTable />

    <!-- Civil Cases Table -->
    <CivilCasesTable />

    <!-- Modal for adding cases -->
    <AddCaseModal 
      v-if="showModal"
      :case-type="modalCaseType"
      @close="closeModal"
      @save="handleSaveCase"
    />
  </div>
</template>

<script>
import { ref } from 'vue'
import CriminalCasesTable from '../components/CriminalCasesTable.vue'
import CivilCasesTable from '../components/CivilCasesTable.vue'
import AddCaseModal from '../components/AddCaseModal.vue'

export default {
  name: 'HomePage',
  components: {
    CriminalCasesTable,
    CivilCasesTable,
    AddCaseModal
  },
  setup() {
    const showModal = ref(false)
    const modalCaseType = ref('')

    const showAddCaseModal = (caseType) => {
      modalCaseType.value = caseType
      showModal.value = true
    }

    const closeModal = () => {
      showModal.value = false
      modalCaseType.value = ''
    }

    const handleSaveCase = (caseData) => {
      // La lógica de guardar se maneja en el modal
      closeModal()
    }

    return {
      showModal,
      modalCaseType,
      showAddCaseModal,
      closeModal,
      handleSaveCase
    }
  }
}
</script>

<style scoped>
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  text-align: left;
}

.page-header h2 {
  color: #0064A0;
  font-size: 2rem;
  margin: 0;
}

.action-buttons {
  display: flex;
  gap: 1rem;
  text-align: center;
}

.add-btn {
  background-color: #00B050;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.3s;
}

.add-btn:hover {
  background-color: #009040;
}

@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }

  .action-buttons {
    justify-content: center;
  }
}
</style>
