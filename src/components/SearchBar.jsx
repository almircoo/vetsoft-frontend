import React, { useState } from 'react';

// Si usas un componente de botón personalizado, asegúrate de importarlo.
// Si no, puedes usar un <button> estándar.
export const SearchBar = ({ onSearch, placeholder = 'Buscar...', loading = false }) => {
  const [query, setQuery] = useState('');

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    // Opcional: Búsqueda en tiempo real
    onSearch(value);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  const handleClear = () => {
    setQuery('');
    onSearch('');
  };

  return (
    <form onSubmit={handleSearch} className="flex gap-2 w-full">
      <div className="relative flex-1">
        {/* Icono de Lupa */}
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        <input
          type="text"
          value={query}
          onChange={handleChange}
          placeholder={placeholder}
          className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-orange-100 bg-white focus:border-orange-500 focus:ring-2 focus:ring-orange-500 focus:ring-opacity-10 text-gray-700 transition-all"
        />

        {/* Spinner de carga interna */}
        {loading && (
          <div className="absolute inset-y-0 right-3 flex items-center">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-orange-500"></div>
          </div>
        )}
      </div>

      {/* Botón de Buscar */}
      <button
        type="submit"
        disabled={loading}
        className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 disabled:opacity-50 transition-colors"
      >
        {loading ? '...' : 'Buscar'}
      </button>

      {/* Botón de Limpiar */}
      {query && (
        <button
          type="button"
          onClick={handleClear}
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
        >
          Limpiar
        </button>
      )}
    </form>
  );
};
