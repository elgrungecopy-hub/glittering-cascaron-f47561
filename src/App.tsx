import { useState } from 'react';

// Types
interface FormData {
  // Identificación
  codigo_ficha: string;
  fecha_inicio: string;
  fecha_fin: string;
  entrevistador: string;
  sector: string;
  tipo_inmueble: string;
  condicion: string;
  
  // Jefe de Hogar
  nombre_jefe: string;
  edad: string;
  sexo: string;
  telefono: string;
  total_personas: string;
  ninos: string;
  adolescentes: string;
  adultos: string;
  adultos_mayores: string;
  tenencia: string;
  
  // Vivienda
  tipo_vivienda: string;
  estado_vivienda: string;
  habitaciones: string;
  banos: string;
  problemas: string[];
  obs_vivienda: string;
  
  // Salud
  centro_salud: string;
  traslado: string;
  enfermedad: string;
  tipo_enf: string[];
  medicamentos: string;
  obs_salud: string;
  
  // Alimentación
  comidas: string;
  nivel_alimento: string;
  apoyo: string;
  refrigeracion: string;
  obs_alimentacion: string;
  
  // Educación
  nivel_edu: string;
  escolarizados: string;
  dificultades: string;
  obs_educacion: string;
  
  // Gas
  tipo_gas: string;
  frecuencia_gas: string;
  fugas: string;
  obs_gas: string;
  
  // Telecomunicaciones
  servicios: string[];
  calidad_internet: string;
  dispositivos: string[];
  obs_telecom: string;
  
  // Deporte
  practica: string;
  frecuencia_dep: string;
  espacios: string;
  obs_deporte: string;
  
  // Adulto Mayor
  cantidad_am: string;
  condicion_am: string;
  pension: string;
  obs_am: string;
  
  // Energía
  servicio_energia: string;
  instalacion: string;
  obs_energia: string;
  
  // Seguridad
  nivel_seguridad: string;
  victima: string;
  luz_publica: string;
  obs_seguridad: string;
  
  // Movilidad
  transporte: string;
  vialidad: string;
  obs_movilidad: string;
  
  // Economía
  ocupacion: string;
  situacion: string;
  ingreso: string;
  emprendimiento: string;
  obs_economia: string;
  
  // Cierre
  prioridad1: string;
  prioridad2: string;
  prioridad3: string;
  nivel_atencion: string;
}

const initialFormData: FormData = {
  codigo_ficha: '',
  fecha_inicio: new Date().toISOString().split('T')[0],
  fecha_fin: '',
  entrevistador: '',
  sector: '',
  tipo_inmueble: '',
  condicion: '',
  nombre_jefe: '',
  edad: '',
  sexo: '',
  telefono: '',
  total_personas: '',
  ninos: '',
  adolescentes: '',
  adultos: '',
  adultos_mayores: '',
  tenencia: '',
  tipo_vivienda: '',
  estado_vivienda: '',
  habitaciones: '',
  banos: '',
  problemas: [],
  obs_vivienda: '',
  centro_salud: '',
  traslado: '',
  enfermedad: '',
  tipo_enf: [],
  medicamentos: '',
  obs_salud: '',
  comidas: '',
  nivel_alimento: '',
  apoyo: '',
  refrigeracion: '',
  obs_alimentacion: '',
  nivel_edu: '',
  escolarizados: '',
  dificultades: '',
  obs_educacion: '',
  tipo_gas: '',
  frecuencia_gas: '',
  fugas: '',
  obs_gas: '',
  servicios: [],
  calidad_internet: '',
  dispositivos: [],
  obs_telecom: '',
  practica: '',
  frecuencia_dep: '',
  espacios: '',
  obs_deporte: '',
  cantidad_am: '',
  condicion_am: '',
  pension: '',
  obs_am: '',
  servicio_energia: '',
  instalacion: '',
  obs_energia: '',
  nivel_seguridad: '',
  victima: '',
  luz_publica: '',
  obs_seguridad: '',
  transporte: '',
  vialidad: '',
  obs_movilidad: '',
  ocupacion: '',
  situacion: '',
  ingreso: '',
  emprendimiento: '',
  obs_economia: '',
  prioridad1: '',
  prioridad2: '',
  prioridad3: '',
  nivel_atencion: '',
};

// Choice lists
const siNoOptions = [
  { value: 'si', label: 'Sí' },
  { value: 'no', 'label': 'No' },
];

const sexoOptions = [
  { value: 'f', label: 'Femenino' },
  { value: 'm', label: 'Masculino' },
  { value: 'o', label: 'Otro' },
];

const tipoInmuebleOptions = [
  { value: 'vivienda', label: 'Vivienda' },
  { value: 'local', label: 'Local' },
  { value: 'mixto', label: 'Mixto' },
];

const condicionInmuebleOptions = [
  { value: 'ocupado', label: 'Ocupado' },
  { value: 'desocupado', label: 'Desocupado' },
];

const tenenciaOptions = [
  { value: 'propia', label: 'Propia' },
  { value: 'alquilada', label: 'Alquilada' },
  { value: 'prestada', label: 'Prestada' },
  { value: 'invadida', label: 'Invadida' },
];

const tipoViviendaOptions = [
  { value: 'casa', label: 'Casa' },
  { value: 'apartamento', label: 'Apartamento' },
  { value: 'rancho', label: 'Rancho' },
  { value: 'cuarto', label: 'Cuarto' },
];

const estadoViviendaOptions = [
  { value: 'bueno', label: 'Bueno' },
  { value: 'regular', label: 'Regular' },
  { value: 'malo', label: 'Malo' },
  { value: 'ruinoso', label: 'Ruinoso' },
];

const problemasViviendaOptions = [
  { value: 'humedad', label: 'Humedad' },
  { value: 'grietas', label: 'Grietas' },
  { value: 'techos', label: 'Techos dañados' },
  { value: 'pisos', label: 'Pisos dañados' },
  { value: 'ventanas', label: 'Ventanas rotas' },
  { value: 'infiltracion', label: 'Infiltración' },
];

const trasladoOptions = [
  { value: 'menos_15', label: 'Menos de 15 min' },
  { value: '15_30', label: '15-30 min' },
  { value: '30_60', label: '30-60 min' },
  { value: 'mas_60', label: 'Más de 60 min' },
];

const tipoEnfermedadOptions = [
  { value: 'diabetes', label: 'Diabetes' },
  { value: 'hipertension', label: 'Hipertensión' },
  { value: 'cardiaca', label: 'Enfermedad cardíaca' },
  { value: 'respiratoria', label: 'Enfermedad respiratoria' },
  { value: 'renal', label: 'Enfermedad renal' },
  { value: 'cancer', label: 'Cáncer' },
  { value: 'otra', label: 'Otra' },
];

const comidasOptions = [
  { value: '1', label: '1 vez al día' },
  { value: '2', label: '2 veces al día' },
  { value: '3', label: '3 veces al día' },
  { value: 'mas_3', label: 'Más de 3 veces' },
];

const nivelOptions = [
  { value: 'alto', label: 'Alto' },
  { value: 'medio', label: 'Medio' },
  { value: 'bajo', label: 'Bajo' },
];

const nivelEducativoOptions = [
  { value: 'ninguno', label: 'Ninguno' },
  { value: 'primaria', label: 'Primaria' },
  { value: 'secundaria', label: 'Secundaria' },
  { value: 'bachillerato', label: 'Bachillerato' },
  { value: 'tecnico', label: 'Técnico' },
  { value: 'universitario', label: 'Universitario' },
  { value: 'postgrado', label: 'Postgrado' },
];

const escolarizadosOptions = [
  { value: 'todos', label: 'Todos' },
  { value: 'algunos', label: 'Algunos' },
  { value: 'ninguno', label: 'Ninguno' },
  { value: 'no_aplica', label: 'No aplica' },
];

const tipoGasOptions = [
  { value: 'bombona', label: 'Bombona' },
  { value: 'red', label: 'Red de gas' },
  { value: 'electricidad', label: 'Electricidad' },
  { value: 'lenia', label: 'Leña' },
  { value: 'otro', label: 'Otro' },
];

const frecuenciaGasOptions = [
  { value: 'diaria', label: 'Diaria' },
  { value: 'semanal', label: 'Semanal' },
  { value: 'quincenal', label: 'Quincenal' },
  { value: 'mensual', label: 'Mensual' },
  { value: 'irregular', label: 'Irregular' },
];

const serviciosTelecomOptions = [
  { value: 'internet', label: 'Internet' },
  { value: 'telefono_fijo', label: 'Teléfono fijo' },
  { value: 'tv_cable', label: 'TV por cable' },
  { value: 'streaming', label: 'Servicios de streaming' },
];

const calidadOptions = [
  { value: 'buena', label: 'Buena' },
  { value: 'regular', label: 'Regular' },
  { value: 'mala', label: 'Mala' },
];

const dispositivosOptions = [
  { value: 'smartphone', label: 'Smartphone' },
  { value: 'tablet', label: 'Tablet' },
  { value: 'computadora', label: 'Computadora' },
  { value: 'smart_tv', label: 'Smart TV' },
  { value: 'consola', label: 'Consola de juegos' },
];

const frecuenciaDepOptions = [
  { value: 'diaria', label: 'Diaria' },
  { value: 'semanal', label: 'Semanal' },
  { value: 'mensual', label: 'Mensual' },
  { value: 'ocasional', label: 'Ocasional' },
  { value: 'nunca', label: 'Nunca' },
];

const condicionAMOptions = [
  { value: 'activa', label: 'Activa e independiente' },
  { value: 'dependiente', label: 'Dependiente parcial' },
  { value: 'cama', label: 'En cama' },
  { value: 'discapacidad', label: 'Con discapacidad' },
];

const servicioEnergiaOptions = [
  { value: 'red_publica', label: 'Red pública' },
  { value: 'panel_solar', label: 'Panel solar' },
  { value: 'generador', label: 'Generador' },
  { value: 'sin_servicio', label: 'Sin servicio' },
];

const nivelSeguridadOptions = [
  { value: 'muy_seguro', label: 'Muy seguro' },
  { value: 'seguro', label: 'Seguro' },
  { value: 'inseguro', label: 'Inseguro' },
  { value: 'muy_inseguro', label: 'Muy inseguro' },
];

const transporteOptions = [
  { value: 'publico', label: 'Transporte público' },
  { value: 'privado', label: 'Vehículo privado' },
  { value: 'bicicleta', label: 'Bicicleta' },
  { value: 'caminando', label: 'Caminando' },
  { value: 'motocicleta', label: 'Motocicleta' },
  { value: 'otro', label: 'Otro' },
];

const estadoVialOptions = [
  { value: 'excelente', label: 'Excelente' },
  { value: 'bueno', label: 'Bueno' },
  { value: 'regular', label: 'Regular' },
  { value: 'malo', label: 'Malo' },
  { value: 'pésimo', label: 'Pésimo' },
];

const situacionLaboralOptions = [
  { value: 'empleado', label: 'Empleado' },
  { value: 'desempleado', label: 'Desempleado' },
  { value: 'independiente', label: 'Trabajador independiente' },
  { value: 'jubilado', label: 'Jubilado' },
  { value: 'estudiante', label: 'Estudiante' },
  { value: 'ama_casa', label: 'Ama de casa' },
];

const nivelAtencionOptions = [
  { value: 'urgente', label: 'Urgente' },
  { value: 'prioritario', label: 'Prioritario' },
  { value: 'normal', label: 'Normal' },
  { value: 'baja', label: 'Baja prioridad' },
];

// Components
function Section({ title, children, isOpen, onToggle }: { title: string; children: React.ReactNode; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="bg-white rounded-lg shadow-md mb-4 overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold text-left flex justify-between items-center hover:from-blue-700 hover:to-blue-800 transition-all"
      >
        <span className="text-lg">{title}</span>
        <svg
          className={`w-6 h-6 transform transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {isOpen && (
        <div className="px-6 py-4 space-y-4 bg-gray-50">
          {children}
        </div>
      )}
    </div>
  );
}

function TextField({ label, name, value, onChange, placeholder, required = false, type = 'text' }: {
  label: string;
  name: keyof FormData;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  placeholder?: string;
  required?: boolean;
  type?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {type === 'textarea' ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
        />
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
        />
      )}
    </div>
  );
}

function SelectField({ label, name, value, onChange, options, required = false }: {
  label: string;
  name: keyof FormData;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: { value: string; label: string }[];
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
      >
        <option value="">Seleccione...</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function MultiSelectField({ label, value, onChange, options }: {
  label: string;
  value: string[];
  onChange: (selected: string[]) => void;
  options: { value: string; label: string }[];
}) {
  const toggleOption = (optionValue: string) => {
    if (value.includes(optionValue)) {
      onChange(value.filter((v) => v !== optionValue));
    } else {
      onChange([...value, optionValue]);
    }
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => toggleOption(opt.value)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
              value.includes(opt.value)
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    identificacion: true,
    jefe_hogar: false,
    vivienda: false,
    salud: false,
    alimentacion: false,
    educacion: false,
    gas: false,
    telecom: false,
    deporte: false,
    adulto_mayor: false,
    energia: false,
    seguridad: false,
    movilidad: false,
    economia: false,
    cierre: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [showSummary, setShowSummary] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleMultiSelectChange = (name: keyof FormData, selected: string[]) => {
    setFormData((prev) => ({ ...prev, [name]: selected }));
  };

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setShowSummary(true);
  };

  const handleReset = () => {
    setFormData(initialFormData);
    setSubmitted(false);
    setShowSummary(false);
    setOpenSections({
      identificacion: true,
      jefe_hogar: false,
      vivienda: false,
      salud: false,
      alimentacion: false,
      educacion: false,
      gas: false,
      telecom: false,
      deporte: false,
      adulto_mayor: false,
      energia: false,
      seguridad: false,
      movilidad: false,
      economia: false,
      cierre: false,
    });
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(formData, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ficha_${formData.codigo_ficha || 'sin_codigo'}_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-center">
            📋 Ficha de Levantamiento Socioeconómico
          </h1>
          <p className="text-center mt-2 text-blue-100">
            Sistema de recolección de datos - Kobo/ODK Compatible
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {submitted && showSummary && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h2 className="text-xl font-bold text-green-800">¡Encuesta completada!</h2>
            </div>
            <p className="text-green-700 mb-4">
              Los datos han sido registrados correctamente. Puede exportar los datos o iniciar una nueva encuesta.
            </p>
            <div className="flex gap-3">
              <button
                onClick={handleExport}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Exportar JSON
              </button>
              <button
                onClick={handleReset}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Nueva Encuesta
              </button>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* 1. Identificación */}
          <Section
            title="1. Identificación del levantamiento"
            isOpen={openSections.identificacion}
            onToggle={() => toggleSection('identificacion')}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TextField
                label="Código de ficha"
                name="codigo_ficha"
                value={formData.codigo_ficha}
                onChange={handleInputChange}
                placeholder="Ej: FIC-2024-001"
                required
              />
              <TextField
                label="Fecha de inicio"
                name="fecha_inicio"
                value={formData.fecha_inicio}
                onChange={handleInputChange}
                type="date"
                required
              />
              <TextField
                label="Fecha de cierre"
                name="fecha_fin"
                value={formData.fecha_fin}
                onChange={handleInputChange}
                type="date"
              />
              <TextField
                label="Nombre del entrevistador"
                name="entrevistador"
                value={formData.entrevistador}
                onChange={handleInputChange}
                placeholder="Nombre completo"
                required
              />
              <TextField
                label="Sector / Calle"
                name="sector"
                value={formData.sector}
                onChange={handleInputChange}
                placeholder="Ubicación geográfica"
                required
              />
              <SelectField
                label="Tipo de inmueble"
                name="tipo_inmueble"
                value={formData.tipo_inmueble}
                onChange={handleInputChange}
                options={tipoInmuebleOptions}
                required
              />
              <SelectField
                label="Condición del inmueble"
                name="condicion"
                value={formData.condicion}
                onChange={handleInputChange}
                options={condicionInmuebleOptions}
                required
              />
            </div>
          </Section>

          {/* 2. Datos del Jefe/a de Familia */}
          <Section
            title="2. Datos del Jefe/a de Familia"
            isOpen={openSections.jefe_hogar}
            onToggle={() => toggleSection('jefe_hogar')}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TextField
                label="Nombre completo"
                name="nombre_jefe"
                value={formData.nombre_jefe}
                onChange={handleInputChange}
                placeholder="Nombre del jefe/a de familia"
                required
              />
              <TextField
                label="Edad"
                name="edad"
                value={formData.edad}
                onChange={handleInputChange}
                type="number"
                placeholder="Años"
                required
              />
              <SelectField
                label="Sexo"
                name="sexo"
                value={formData.sexo}
                onChange={handleInputChange}
                options={sexoOptions}
                required
              />
              <TextField
                label="Teléfono"
                name="telefono"
                value={formData.telefono}
                onChange={handleInputChange}
                placeholder="Número de contacto"
              />
              <TextField
                label="Total de personas en el hogar"
                name="total_personas"
                value={formData.total_personas}
                onChange={handleInputChange}
                type="number"
                required
              />
              <TextField
                label="Niños (0-11 años)"
                name="ninos"
                value={formData.ninos}
                onChange={handleInputChange}
                type="number"
              />
              <TextField
                label="Adolescentes (12-17 años)"
                name="adolescentes"
                value={formData.adolescentes}
                onChange={handleInputChange}
                type="number"
              />
              <TextField
                label="Adultos (18-59 años)"
                name="adultos"
                value={formData.adultos}
                onChange={handleInputChange}
                type="number"
              />
              <TextField
                label="Adultos mayores (60+ años)"
                name="adultos_mayores"
                value={formData.adultos_mayores}
                onChange={handleInputChange}
                type="number"
              />
              <SelectField
                label="Tenencia de vivienda"
                name="tenencia"
                value={formData.tenencia}
                onChange={handleInputChange}
                options={tenenciaOptions}
                required
              />
            </div>
          </Section>

          {/* 3.1 Vivienda */}
          <Section
            title="3.1 Vivienda"
            isOpen={openSections.vivienda}
            onToggle={() => toggleSection('vivienda')}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SelectField
                label="Tipo de vivienda"
                name="tipo_vivienda"
                value={formData.tipo_vivienda}
                onChange={handleInputChange}
                options={tipoViviendaOptions}
                required
              />
              <SelectField
                label="Estado de la vivienda"
                name="estado_vivienda"
                value={formData.estado_vivienda}
                onChange={handleInputChange}
                options={estadoViviendaOptions}
                required
              />
              <TextField
                label="Número de habitaciones"
                name="habitaciones"
                value={formData.habitaciones}
                onChange={handleInputChange}
                type="number"
              />
              <TextField
                label="Número de baños"
                name="banos"
                value={formData.banos}
                onChange={handleInputChange}
                type="number"
              />
              <div className="md:col-span-2">
                <MultiSelectField
                  label="Problemas estructurales"
                  value={formData.problemas}
                  onChange={(selected) => handleMultiSelectChange('problemas', selected)}
                  options={problemasViviendaOptions}
                />
              </div>
              <div className="md:col-span-2">
                <TextField
                  label="Observaciones"
                  name="obs_vivienda"
                  value={formData.obs_vivienda}
                  onChange={handleInputChange}
                  type="textarea"
                  placeholder="Describa cualquier observación relevante sobre la vivienda"
                />
              </div>
            </div>
          </Section>

          {/* 3.2 Salud */}
          <Section
            title="3.2 Salud"
            isOpen={openSections.salud}
            onToggle={() => toggleSection('salud')}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TextField
                label="Centro de salud cercano"
                name="centro_salud"
                value={formData.centro_salud}
                onChange={handleInputChange}
                placeholder="Nombre del centro de salud"
              />
              <SelectField
                label="Tiempo de traslado"
                name="traslado"
                value={formData.traslado}
                onChange={handleInputChange}
                options={trasladoOptions}
              />
              <SelectField
                label="¿Enfermedades crónicas?"
                name="enfermedad"
                value={formData.enfermedad}
                onChange={handleInputChange}
                options={siNoOptions}
              />
              {formData.enfermedad === 'si' && (
                <div className="md:col-span-2">
                  <MultiSelectField
                    label="Tipo de enfermedad"
                    value={formData.tipo_enf}
                    onChange={(selected) => handleMultiSelectChange('tipo_enf', selected)}
                    options={tipoEnfermedadOptions}
                  />
                </div>
              )}
              <SelectField
                label="Acceso a medicamentos"
                name="medicamentos"
                value={formData.medicamentos}
                onChange={handleInputChange}
                options={calidadOptions}
              />
              <div className="md:col-span-2">
                <TextField
                  label="Observaciones"
                  name="obs_salud"
                  value={formData.obs_salud}
                  onChange={handleInputChange}
                  type="textarea"
                  placeholder="Describa cualquier observación relevante sobre salud"
                />
              </div>
            </div>
          </Section>

          {/* 3.3 Alimentación */}
          <Section
            title="3.3 Alimentación"
            isOpen={openSections.alimentacion}
            onToggle={() => toggleSection('alimentacion')}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SelectField
                label="Comidas al día"
                name="comidas"
                value={formData.comidas}
                onChange={handleInputChange}
                options={comidasOptions}
              />
              <SelectField
                label="Acceso a alimentos"
                name="nivel_alimento"
                value={formData.nivel_alimento}
                onChange={handleInputChange}
                options={nivelOptions}
              />
              <SelectField
                label="¿Recibe apoyo alimentario?"
                name="apoyo"
                value={formData.apoyo}
                onChange={handleInputChange}
                options={siNoOptions}
              />
              <SelectField
                label="¿Tiene refrigeración?"
                name="refrigeracion"
                value={formData.refrigeracion}
                onChange={handleInputChange}
                options={siNoOptions}
              />
              <div className="md:col-span-2">
                <TextField
                  label="Observaciones"
                  name="obs_alimentacion"
                  value={formData.obs_alimentacion}
                  onChange={handleInputChange}
                  type="textarea"
                  placeholder="Describa cualquier observación relevante sobre alimentación"
                />
              </div>
            </div>
          </Section>

          {/* 3.4 Educación */}
          <Section
            title="3.4 Educación"
            isOpen={openSections.educacion}
            onToggle={() => toggleSection('educacion')}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SelectField
                label="Nivel educativo del jefe/a"
                name="nivel_edu"
                value={formData.nivel_edu}
                onChange={handleInputChange}
                options={nivelEducativoOptions}
              />
              <SelectField
                label="Niños escolarizados"
                name="escolarizados"
                value={formData.escolarizados}
                onChange={handleInputChange}
                options={escolarizadosOptions}
              />
              <SelectField
                label="¿Dificultades de acceso?"
                name="dificultades"
                value={formData.dificultades}
                onChange={handleInputChange}
                options={siNoOptions}
              />
              <div className="md:col-span-2">
                <TextField
                  label="Observaciones"
                  name="obs_educacion"
                  value={formData.obs_educacion}
                  onChange={handleInputChange}
                  type="textarea"
                  placeholder="Describa cualquier observación relevante sobre educación"
                />
              </div>
            </div>
          </Section>

          {/* 3.5 Gas */}
          <Section
            title="3.5 Gas"
            isOpen={openSections.gas}
            onToggle={() => toggleSection('gas')}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SelectField
                label="Tipo de suministro"
                name="tipo_gas"
                value={formData.tipo_gas}
                onChange={handleInputChange}
                options={tipoGasOptions}
              />
              <SelectField
                label="Frecuencia de suministro"
                name="frecuencia_gas"
                value={formData.frecuencia_gas}
                onChange={handleInputChange}
                options={frecuenciaGasOptions}
              />
              <SelectField
                label="¿Fugas detectadas?"
                name="fugas"
                value={formData.fugas}
                onChange={handleInputChange}
                options={siNoOptions}
              />
              <div className="md:col-span-2">
                <TextField
                  label="Observaciones"
                  name="obs_gas"
                  value={formData.obs_gas}
                  onChange={handleInputChange}
                  type="textarea"
                  placeholder="Describa cualquier observación relevante sobre gas"
                />
              </div>
            </div>
          </Section>

          {/* 3.6 Telecomunicaciones */}
          <Section
            title="3.6 Telecomunicaciones"
            isOpen={openSections.telecom}
            onToggle={() => toggleSection('telecom')}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <MultiSelectField
                  label="Servicios disponibles"
                  value={formData.servicios}
                  onChange={(selected) => handleMultiSelectChange('servicios', selected)}
                  options={serviciosTelecomOptions}
                />
              </div>
              <SelectField
                label="Calidad de internet"
                name="calidad_internet"
                value={formData.calidad_internet}
                onChange={handleInputChange}
                options={calidadOptions}
              />
              <div className="md:col-span-2">
                <MultiSelectField
                  label="Dispositivos disponibles"
                  value={formData.dispositivos}
                  onChange={(selected) => handleMultiSelectChange('dispositivos', selected)}
                  options={dispositivosOptions}
                />
              </div>
              <div className="md:col-span-2">
                <TextField
                  label="Observaciones"
                  name="obs_telecom"
                  value={formData.obs_telecom}
                  onChange={handleInputChange}
                  type="textarea"
                  placeholder="Describa cualquier observación relevante sobre telecomunicaciones"
                />
              </div>
            </div>
          </Section>

          {/* 3.7 Deporte */}
          <Section
            title="3.7 Deporte"
            isOpen={openSections.deporte}
            onToggle={() => toggleSection('deporte')}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SelectField
                label="¿Practican deporte?"
                name="practica"
                value={formData.practica}
                onChange={handleInputChange}
                options={siNoOptions}
              />
              {formData.practica === 'si' && (
                <SelectField
                  label="Frecuencia"
                  name="frecuencia_dep"
                  value={formData.frecuencia_dep}
                  onChange={handleInputChange}
                  options={frecuenciaDepOptions}
                />
              )}
              <SelectField
                label="¿Espacios disponibles?"
                name="espacios"
                value={formData.espacios}
                onChange={handleInputChange}
                options={siNoOptions}
              />
              <div className="md:col-span-2">
                <TextField
                  label="Observaciones"
                  name="obs_deporte"
                  value={formData.obs_deporte}
                  onChange={handleInputChange}
                  type="textarea"
                  placeholder="Describa cualquier observación relevante sobre deporte"
                />
              </div>
            </div>
          </Section>

          {/* 3.8 Adulto Mayor */}
          <Section
            title="3.8 Adulto Mayor"
            isOpen={openSections.adulto_mayor}
            onToggle={() => toggleSection('adulto_mayor')}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TextField
                label="Cantidad de adultos mayores"
                name="cantidad_am"
                value={formData.cantidad_am}
                onChange={handleInputChange}
                type="number"
              />
              <SelectField
                label="Condición"
                name="condicion_am"
                value={formData.condicion_am}
                onChange={handleInputChange}
                options={condicionAMOptions}
              />
              <SelectField
                label="¿Acceso a pensión?"
                name="pension"
                value={formData.pension}
                onChange={handleInputChange}
                options={siNoOptions}
              />
              <div className="md:col-span-2">
                <TextField
                  label="Observaciones"
                  name="obs_am"
                  value={formData.obs_am}
                  onChange={handleInputChange}
                  type="textarea"
                  placeholder="Describa cualquier observación relevante sobre adultos mayores"
                />
              </div>
            </div>
          </Section>

          {/* 3.9 Energía */}
          <Section
            title="3.9 Energía"
            isOpen={openSections.energia}
            onToggle={() => toggleSection('energia')}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SelectField
                label="Servicio eléctrico"
                name="servicio_energia"
                value={formData.servicio_energia}
                onChange={handleInputChange}
                options={servicioEnergiaOptions}
              />
              <SelectField
                label="Estado de instalación"
                name="instalacion"
                value={formData.instalacion}
                onChange={handleInputChange}
                options={estadoViviendaOptions}
              />
              <div className="md:col-span-2">
                <TextField
                  label="Observaciones"
                  name="obs_energia"
                  value={formData.obs_energia}
                  onChange={handleInputChange}
                  type="textarea"
                  placeholder="Describa cualquier observación relevante sobre energía"
                />
              </div>
            </div>
          </Section>

          {/* 3.10 Seguridad */}
          <Section
            title="3.10 Seguridad"
            isOpen={openSections.seguridad}
            onToggle={() => toggleSection('seguridad')}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SelectField
                label="Nivel de seguridad"
                name="nivel_seguridad"
                value={formData.nivel_seguridad}
                onChange={handleInputChange}
                options={nivelSeguridadOptions}
              />
              <SelectField
                label="¿Ha sido víctima de delito?"
                name="victima"
                value={formData.victima}
                onChange={handleInputChange}
                options={siNoOptions}
              />
              <SelectField
                label="Iluminación pública"
                name="luz_publica"
                value={formData.luz_publica}
                onChange={handleInputChange}
                options={calidadOptions}
              />
              <div className="md:col-span-2">
                <TextField
                  label="Observaciones"
                  name="obs_seguridad"
                  value={formData.obs_seguridad}
                  onChange={handleInputChange}
                  type="textarea"
                  placeholder="Describa cualquier observación relevante sobre seguridad"
                />
              </div>
            </div>
          </Section>

          {/* 3.11 Movilidad */}
          <Section
            title="3.11 Movilidad"
            isOpen={openSections.movilidad}
            onToggle={() => toggleSection('movilidad')}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SelectField
                label="Medio de transporte principal"
                name="transporte"
                value={formData.transporte}
                onChange={handleInputChange}
                options={transporteOptions}
              />
              <SelectField
                label="Estado vial"
                name="vialidad"
                value={formData.vialidad}
                onChange={handleInputChange}
                options={estadoVialOptions}
              />
              <div className="md:col-span-2">
                <TextField
                  label="Observaciones"
                  name="obs_movilidad"
                  value={formData.obs_movilidad}
                  onChange={handleInputChange}
                  type="textarea"
                  placeholder="Describa cualquier observación relevante sobre movilidad"
                />
              </div>
            </div>
          </Section>

          {/* 3.12 Economía */}
          <Section
            title="3.12 Economía"
            isOpen={openSections.economia}
            onToggle={() => toggleSection('economia')}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TextField
                label="Ocupación"
                name="ocupacion"
                value={formData.ocupacion}
                onChange={handleInputChange}
                placeholder="Describa la ocupación principal"
              />
              <SelectField
                label="Situación laboral"
                name="situacion"
                value={formData.situacion}
                onChange={handleInputChange}
                options={situacionLaboralOptions}
              />
              <SelectField
                label="Nivel de ingreso"
                name="ingreso"
                value={formData.ingreso}
                onChange={handleInputChange}
                options={nivelOptions}
              />
              <SelectField
                label="¿Tiene emprendimiento?"
                name="emprendimiento"
                value={formData.emprendimiento}
                onChange={handleInputChange}
                options={siNoOptions}
              />
              <div className="md:col-span-2">
                <TextField
                  label="Observaciones"
                  name="obs_economia"
                  value={formData.obs_economia}
                  onChange={handleInputChange}
                  type="textarea"
                  placeholder="Describa cualquier observación relevante sobre economía"
                />
              </div>
            </div>
          </Section>

          {/* 4. Cierre */}
          <Section
            title="4. Cierre"
            isOpen={openSections.cierre}
            onToggle={() => toggleSection('cierre')}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TextField
                label="Prioridad 1"
                name="prioridad1"
                value={formData.prioridad1}
                onChange={handleInputChange}
                placeholder="Necesidad más urgente"
              />
              <TextField
                label="Prioridad 2"
                name="prioridad2"
                value={formData.prioridad2}
                onChange={handleInputChange}
                placeholder="Segunda necesidad"
              />
              <TextField
                label="Prioridad 3"
                name="prioridad3"
                value={formData.prioridad3}
                onChange={handleInputChange}
                placeholder="Tercera necesidad"
              />
              <SelectField
                label="Nivel de atención requerido"
                name="nivel_atencion"
                value={formData.nivel_atencion}
                onChange={handleInputChange}
                options={nivelAtencionOptions}
                required
              />
            </div>
          </Section>

          {/* Submit Button */}
          <div className="flex justify-center gap-4 pt-6">
            <button
              type="submit"
              className="px-8 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold rounded-lg hover:from-green-700 hover:to-green-800 transition-all shadow-lg flex items-center gap-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Guardar Encuesta
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-8 py-3 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-700 transition-all shadow-lg flex items-center gap-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Limpiar Formulario
            </button>
          </div>
        </form>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-12 py-6">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gray-400">
            Sistema de Levantamiento Socioeconómico - Compatible con KoboToolbox y ODK Collect
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Formato XLSForm estándar para recolección de datos en campo
          </p>
        </div>
      </footer>
    </div>
  );
}
