import { defineStore } from 'pinia'

export const useCasesStore = defineStore('cases', {
  state: () => ({
    currentUser: {
      name: 'Juan Pérez',
      profile: 'Abogado Senior',
      id: 'user001'
    },
    criminalCases: [
      {
        id: 'CP-2024-001',
        court: '1° Juzgado de Garantía',
        ruc: '76.123.456-7',
        rit: 'RIT-123-2024',
        name: 'Fraude Tributario S.A.',
        instance: 'Primera Instancia',
        filingDate: '15/01/2024',
        status: 'Activo',
        alert: 'Audiencia pendiente',
        alertLevel: 'medium',
        details: {
          caratula: 'Fraude Tributario S.A.',
          fechaPresentacion: '15/01/2024',
          procedimiento: 'Penal Tributario',
          fechaTraslado: '20/01/2024',
          tribunal: '1° Juzgado de Garantía de Santiago',
          materias: 'Fraude al Fisco',
          abogado: 'María González',
          monto: '$15.000.000',
          estado: 'Activo',
          orden: 'Citación a declarar'
        }
      },
      {
        id: 'CP-2024-002',
        court: '2° Juzgado de Garantía',
        ruc: '76.987.654-3',
        rit: 'RIT-456-2024',
        name: 'Evasión Impuestos Ltda.',
        instance: 'Primera Instancia',
        filingDate: '03/02/2024',
        status: 'Pendiente',
        alert: 'Vencimiento próximo',
        alertLevel: 'high',
        details: {
          caratula: 'Evasión Impuestos Ltda.',
          fechaPresentacion: '03/02/2024',
          procedimiento: 'Penal Tributario',
          fechaTraslado: '08/02/2024',
          tribunal: '2° Juzgado de Garantía de Santiago',
          materias: 'Evasión Tributaria',
          abogado: 'Carlos Mendoza',
          monto: '$25.000.000',
          estado: 'Pendiente',
          orden: 'Investigación en curso'
        }
      }
    ],
    civilCases: [
      {
        id: 'CC-2024-001',
        court: '1° Juzgado Civil',
        ruc: '76.555.333-1',
        rit: 'C-789-2024',
        caratula: 'Cobranza Administrativa vs. Constructora ABC',
        procedure: 'Ejecutivo',
        instance: 'Primera Instancia',
        alert: 'Sin alertas',
        alertLevel: 'low',
        details: {
          fechaPresentacion: '10/01/2024',
          procedimiento: 'Ejecutivo',
          fechaTraslado: '15/01/2024',
          tribunal: '1° Juzgado Civil de Santiago',
          materias: 'Cobranza Administrativa',
          abogado: 'Ana Torres',
          monto: '$5.000.000',
          estado: 'En tramitación',
          orden: 'Embargo de bienes'
        }
      },
      {
        id: 'CC-2024-002',
        court: '2° Juzgado Civil',
        ruc: '76.111.222-8',
        rit: 'C-012-2024',
        caratula: 'Recurso de Reposición vs. Comercial XYZ',
        procedure: 'Ordinario',
        instance: 'Segunda Instancia',
        alert: 'Resolución pendiente',
        alertLevel: 'medium',
        details: {
          fechaPresentacion: '20/12/2023',
          procedimiento: 'Ordinario',
          fechaTraslado: '05/01/2024',
          tribunal: '2° Juzgado Civil de Santiago',
          materias: 'Recurso de Reposición',
          abogado: 'Luis Fernández',
          monto: '$8.500.000',
          estado: 'Segunda Instancia',
          orden: 'Recurso interpuesto'
        }
      }
    ]
  }),

  getters: {
    getAllCases: (state) => [...state.criminalCases, ...state.civilCases],
    getCaseById: (state) => (id) => {
      return [...state.criminalCases, ...state.civilCases].find(c => c.id === id)
    }
  },

  actions: {
    addCriminalCase(newCase) {
      const id = `CP-2024-${String(this.criminalCases.length + 1).padStart(3, '0')}`
      this.criminalCases.push({ ...newCase, id })
    },
    
    addCivilCase(newCase) {
      const id = `CC-2024-${String(this.civilCases.length + 1).padStart(3, '0')}`
      this.civilCases.push({ ...newCase, id })
    },
    
    updateCase(id, updatedCase) {
      const criminalIndex = this.criminalCases.findIndex(c => c.id === id)
      if (criminalIndex !== -1) {
        this.criminalCases[criminalIndex] = { ...this.criminalCases[criminalIndex], ...updatedCase }
        return
      }
      
      const civilIndex = this.civilCases.findIndex(c => c.id === id)
      if (civilIndex !== -1) {
        this.civilCases[civilIndex] = { ...this.civilCases[civilIndex], ...updatedCase }
      }
    }
  }
})
