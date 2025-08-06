<template>
  <div class="modal-overlay" @click="$emit('close')">
    <div class="modal-content" @click.stop>
      <div class="modal-header">
        <h3>Agregar Nuevo Caso {{ caseType === 'criminal' ? 'Penal' : 'Civil' }}</h3>
        <button class="close-btn" @click="$emit('close')">×</button>
      </div>
      <div class="modal-body">
        <form @submit.prevent="handleSubmit">
          <div class="form-grid">
            <div class="form-field">
              <label>RUC:</label>
              <input 
                v-model="formData.ruc" 
                type="text" 
                placeholder="Ej: 76.123.456-7" 
                required
              >
            </div>
            <div class="form-field">
              <label>RIT:</label>
              <input 
                v-model="formData.rit" 
                type="text" 
                placeholder="Ej: RIT-123-2024" 
                required
              >
            </div>
            <div class="form-field">
              <label>{{ caseType === 'criminal' ? 'Nombre del Caso' : 'Carátula' }}:</label>
              <input 
                v-model="formData.name" 
                type="text" 
                placeholder="Ingrese el nombre" 
                required
              >
            </div>
            <div class="form-field">
              <label>Tribunal:</label>
              <select v-model="formData.court" required>
                <option value="">Seleccione tribunal</option>
                <option value="1° Juzgado de Garantía">1° Juzgado de Garantía</option>
                <option value="2° Juzgado de Garantía">2° Juzgado de Garantía</option>
                <option value="1° Juzgado Civil">1° Juzgado Civil</option>
                <option value="2° Juzgado Civil">2° Juzgado Civil</option>
              </select>
            </div>
            <div class="form-field">
              <label>Procedimiento:</label>
              <select v-model="formData.procedure" required>
                <option value="">Seleccione procedimiento</option>
                <option v-if="caseType === 'criminal'" value="Penal Tributario">Penal Tributario</option>
                <template v-else>
                  <option value="Ejecutivo">Ejecutivo</option>
                  <option value="Ordinario">Ordinario</option>
                </template>
              </select>
            </div>
            <div class="form-field">
              <label>Abogado Asignado:</label>
              <select v-model="formData.lawyer" required>
                <option value="">Seleccione abogado</option>
                <option value="María González">María González</option>
                <option value="Carlos Mendoza">Carlos Mendoza</option>
                <option value="Ana Torres">Ana Torres</option>
                <option value="Luis Fernández">Luis Fernández</option>
              </select>
            </div>
          </div>
          <div class="modal-buttons">
            <button type="button" class="cancel-btn" @click="$emit('close')">
              Cancelar
            </button>
            <button type="submit" class="submit-btn">
              Guardar Caso
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useCasesStore } from '../stores/casesStore'

export default {
  name: 'AddCaseModal',
  props: {
    caseType: {
      type: String,
      required: true
    }
  },
  emits: ['close', 'save'],
  setup(props, { emit }) {
    const casesStore = useCasesStore()
    
    const formData = ref({
      ruc: '',
      rit: '',
      name: '',
      court: '',
      procedure: '',
      lawyer: ''
    })

    const handleSubmit = () => {
      const newCase = {
        ruc: formData.value.ruc,
        rit: formData.value.rit,
        name: formData.value.name,
        caratula: formData.value.name,
        court: formData.value.court,
        procedure: formData.value.procedure,
        instance: 'Primera Instancia',
        filingDate: new Date().toLocaleDateString('es-ES'),
        status: 'Activo',
        alert: 'Caso nuevo',
        alertLevel: 'low',
        details: {
          caratula: formData.value.name,
          fechaPresentacion: new Date().toLocaleDateString('es-ES'),
          procedimiento: formData.value.procedure,
          fechaTraslado: new Date().toLocaleDateString('es-ES'),
          tribunal: formData.value.court,
          materias: formData.value.procedure,
          abogado: formData.value.lawyer,
          monto: '$0',
          estado: 'Activo',
          orden: 'Caso en preparación'
        }
      }

      if (props.caseType === 'criminal') {
        casesStore.addCriminalCase(newCase)
      } else {
        casesStore.addCivilCase(newCase)
      }

      emit('save', newCase)
      alert(`Caso agregado exitosamente`)
    }

    return {
      formData,
      handleSubmit
    }
  }
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  max-width: 600px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-header {
  background-color: #0064A0;
  color: white;
  padding: 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-radius: 8px 8px 0 0;
}

.modal-header h3 {
  margin: 0;
  font-size: 1.3rem;
  text-align: left;
}

.close-btn {
  background: none;
  border: none;
  color: white;
  font-size: 2rem;
  cursor: pointer;
  padding: 0;
  width: 2rem;
  height: 2rem;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  transition: background-color 0.3s;
}

.close-btn:hover {
  background-color: rgba(255, 255, 255, 0.2);
}

.modal-body {
  padding: 2rem;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.form-field {
  display: flex;
  flex-direction: column;
  text-align: left;
}

.form-field label {
  font-weight: bold;
  color: #0064A0;
  margin-bottom: 0.5rem;
}

.form-field input,
.form-field select {
  padding: 0.75rem;
  border: 1px solid #DDD;
  border-radius: 4px;
  font-size: 1rem;
  font-family: Arial, sans-serif;
}

.form-field input:focus,
.form-field select:focus {
  outline: none;
  border-color: #0064A0;
  box-shadow: 0 0 5px rgba(0, 100, 160, 0.3);
}

.modal-buttons {
  display: flex;
  justify-content: center;
  gap: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #E0E0E0;
}

.cancel-btn {
  background-color: #737373;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.3s;
}

.cancel-btn:hover {
  background-color: #606060;
}

.submit-btn {
  background-color: #00B050;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.3s;
}

.submit-btn:hover {
  background-color: #009040;
}
</style>
