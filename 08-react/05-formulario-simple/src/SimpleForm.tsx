import React, { useState } from 'react';
import './SimpleForm.css';

export const SimpleForm: React.FC = () => {
  const [name, setName] = useState('');
  const [nameError, setNameError] = useState('');
  
  const [age, setAge] = useState('');
  const [ageError, setAgeError] = useState('');
  
  const [specialty, setSpecialty] = useState('');
  
  const [submittedData, setSubmittedData] = useState<{name: string, age: string, specialty: string} | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateName = (val: string) => {
    if (!val.trim()) return '';
    if (val.trim().length < 3) return 'Debe tener al menos 3 letras.';
    if (/\d/.test(val)) return 'El nombre no puede contener números.';
    if (/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/.test(val)) return 'Solo letras y espacios.';
    return '';
  };

  const validateAge = (val: string) => {
    if (!val.trim()) return '';
    const num = parseInt(val, 10);
    if (isNaN(num)) return 'Debe ser un número válido.';
    if (num < 13) return 'Debes tener al menos 13 años.';
    if (num > 120) return 'Edad no válida.';
    return '';
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setName(val);
    setNameError(validateName(val));
  };

  const handleAgeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setAge(val);
    setAgeError(validateAge(val));
  };

  const isFormValid = () => {
    return name.trim() !== '' && 
           nameError === '' && 
           age.trim() !== '' && 
           ageError === '' && 
           specialty !== '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nErr = validateName(name);
    const aErr = validateAge(age);
    
    if (!name.trim()) setNameError('Por favor, ingresa tu nombre.');
    if (!age.trim()) setAgeError('Por favor, ingresa tu edad.');
    if (!specialty) return; // Should be handled by disabled button, but just in case
    
    if (!nErr && !aErr && name.trim() && age.trim() && specialty) {
      setSubmittedData({
        name: name.trim(),
        age: age.trim(),
        specialty
      });
      setIsSubmitted(true);
    }
  };

  const handleReset = () => {
    setName('');
    setNameError('');
    setAge('');
    setAgeError('');
    setSpecialty('');
    setSubmittedData(null);
    setIsSubmitted(false);
  };

  return (
    <div className="form-card">
      {!isSubmitted ? (
        <form onSubmit={handleSubmit} className="fade-in">
          <h2 className="form-title">Registro</h2>
          <p className="form-subtitle">Completa tus datos para continuar.</p>
          
          <div className="input-group">
            <label htmlFor="nameInput" className="input-label">Nombre completo</label>
            <input
              id="nameInput"
              type="text"
              className={`custom-input ${nameError ? 'input-error' : ''}`}
              value={name}
              onChange={handleNameChange}
              autoComplete="off"
            />
            {nameError && <span className="error-text fade-in-fast">{nameError}</span>}
          </div>

          <div className="input-group">
            <label htmlFor="ageInput" className="input-label">Edad</label>
            <input
              id="ageInput"
              type="number"
              className={`custom-input ${ageError ? 'input-error' : ''}`}
              value={age}
              onChange={handleAgeChange}
              min="13"
              max="120"
            />
            {ageError && <span className="error-text fade-in-fast">{ageError}</span>}
          </div>

          <div className="input-group">
            <label htmlFor="specialtySelect" className="input-label">Especialidad</label>
            <select
              id="specialtySelect"
              className="custom-input custom-select"
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
            >
              <option value="" disabled>Selecciona una opción</option>
              <option value="Informática">Informática</option>
              <option value="Construcciones">Construcciones</option>
              <option value="Electrónica">Electrónica</option>
            </select>
          </div>
          
          <button 
            type="submit" 
            className="btn-submit"
            disabled={!isFormValid()}
          >
            Confirmar Registro
          </button>
        </form>
      ) : (
        <div className="success-message fade-in">
          <div className="success-icon">✨</div>
          <h2 className="welcome-text">¡Hola, {submittedData?.name}!</h2>
          <div className="success-details">
            <p><strong>Edad:</strong> {submittedData?.age} años</p>
            <p><strong>Especialidad:</strong> {submittedData?.specialty}</p>
          </div>
          <p className="success-subtitle">Es un placer conocerte. Tu registro ha sido procesado con éxito.</p>
          <button onClick={handleReset} className="btn-back">
            Volver
          </button>
        </div>
      )}
    </div>
  );
};
