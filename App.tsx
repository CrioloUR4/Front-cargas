import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Search, 
  Filter, 
  RefreshCw, 
  MapPin, 
  Truck, 
  Weight, 
  Clock, 
  ChevronRight,
  AlertCircle,
  Settings,
  GripHorizontal,
  Eye,
  EyeOff,
  ChevronDown,
  Check
} from 'lucide-react';
import { CARGAS_MOCK } from './constants';
import { Carga, FilterState, ColumnDef, ColumnId, ColumnFilters } from './types';
import StatCard from './components/StatCard';
import Modal from './components/Modal';

// Helper to parse Brazilian number strings "28.075,000" -> 28075.00
const parseWeight = (weightStr: string): number => {
  if (!weightStr) return 0;
  const cleanStr = weightStr.replace(/\./g, '').replace(',', '.');
  return parseFloat(cleanStr);
};

const DEFAULT_COLUMNS: ColumnDef[] = [
  { id: 'status', label: 'Status', visible: true },
  { id: 'dt', label: 'DT / Data', visible: true },
  { id: 'regiao', label: 'Região / Origem', visible: true },
  { id: 'cliente', label: 'Cliente / Local', visible: true },
  { id: 'peso', label: 'Peso (Kg)', visible: true },
  { id: 'acoes', label: 'Ações', visible: true },
];

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<Carga[]>([]);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [selectedCarga, setSelectedCarga] = useState<Carga | null>(null);

  // Column State
  const [columns, setColumns] = useState<ColumnDef[]>(DEFAULT_COLUMNS);
  const [showColumnMenu, setShowColumnMenu] = useState(false);
  const [draggingColumn, setDraggingColumn] = useState<number | null>(null);
  const dragItem = useRef<number | null>(null);
  const dragOverItem = useRef<number | null>(null);

  // Origin Multi-Select State
  const [showOriginMenu, setShowOriginMenu] = useState(false);
  const originMenuRef = useRef<HTMLDivElement>(null);

  // Filter States
  const [globalFilter, setGlobalFilter] = useState(''); 
  const [colFilters, setColFilters] = useState<ColumnFilters>({
    status: 'all',
    dt: '',
    regiao: [], // Array para multi-select
    cliente: '',
    peso: ''
  });

  // Close menus on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (originMenuRef.current && !originMenuRef.current.contains(event.target as Node)) {
        setShowOriginMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Initial Load Simulation
  useEffect(() => {
    loadData();
    const interval = setInterval(() => { loadData(true); }, 60000);
    return () => clearInterval(interval);
  }, []);

  const loadData = (isRefresh = false) => {
    if (!isRefresh) setLoading(true);
    setTimeout(() => {
      const now = new Date();
      const enrichedData = CARGAS_MOCK.map(item => {
        const isNew = item.first_seen.includes("26.11.2025"); 
        return { ...item, isNew };
      });
      enrichedData.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
      setData(enrichedData);
      setLastUpdate(new Date());
      setLoading(false);
    }, 800);
  };

  // Derived Statistics
  const stats = useMemo(() => {
    const totalCargas = data.length;
    const totalPeso = data.reduce((acc, curr) => acc + parseWeight(curr.peso), 0);
    const totalNovas = data.filter(c => c.isNew).length;
    return { totalCargas, totalPeso, totalNovas };
  }, [data]);

  // Extract Unique Origins for Filter
  const uniqueOrigins = useMemo(() => {
    const origins = new Set(data.map(d => d.origem));
    return Array.from(origins).sort();
  }, [data]);

  // Filtering Logic
  const filteredData = useMemo(() => {
    return data.filter(item => {
      // Global Search
      if (globalFilter) {
        const searchStr = globalFilter.toLowerCase();
        const globalMatch = 
          item.dt.toLowerCase().includes(searchStr) || 
          item.clientes.toLowerCase().includes(searchStr) ||
          item.municipio.toLowerCase().includes(searchStr);
        if (!globalMatch) return false;
      }

      // Column Filters
      // 1. Status
      if (colFilters.status === 'new' && !item.isNew) return false;
      if (colFilters.status === 'normal' && item.isNew) return false;

      // 2. DT
      if (colFilters.dt && !item.dt.includes(colFilters.dt) && !item.data_hora.includes(colFilters.dt)) return false;

      // 3. Regiao/Origem (Multi-select)
      if (colFilters.regiao.length > 0) {
        // Se houver filtros selecionados, a origem do item TEM que estar na lista
        if (!colFilters.regiao.includes(item.origem)) return false;
      }

      // 4. Cliente
      if (colFilters.cliente) {
        const term = colFilters.cliente.toLowerCase();
        const match = 
          item.clientes.toLowerCase().includes(term) || 
          item.municipio.toLowerCase().includes(term) || 
          item.uf.toLowerCase().includes(term);
        if (!match) return false;
      }

      // 5. Peso
      if (colFilters.peso) {
        if (!item.peso.includes(colFilters.peso)) return false;
      }

      return true;
    });
  }, [data, globalFilter, colFilters]);

  // Drag & Drop Handlers
  const handleDragStart = (e: React.DragEvent<HTMLTableHeaderCellElement>, index: number) => {
    dragItem.current = index;
    setDraggingColumn(index);
  };

  const handleDragEnter = (e: React.DragEvent<HTMLTableHeaderCellElement>, index: number) => {
    dragOverItem.current = index;
    e.preventDefault();
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault(); 
  };

  const handleDrop = () => {
    const _dragItem = dragItem.current;
    const _dragOverItem = dragOverItem.current;

    if (_dragItem !== null && _dragOverItem !== null && _dragItem !== _dragOverItem) {
      const newCols = [...columns];
      const draggedColContent = newCols[_dragItem];
      newCols.splice(_dragItem, 1);
      newCols.splice(_dragOverItem, 0, draggedColContent);
      setColumns(newCols);
    }
    
    setDraggingColumn(null);
    dragItem.current = null;
    dragOverItem.current = null;
  };

  const toggleColumnVisibility = (id: ColumnId) => {
    setColumns(prev => prev.map(c => c.id === id ? { ...c, visible: !c.visible } : c));
  };

  const toggleOriginFilter = (origin: string) => {
    setColFilters(prev => {
      const current = prev.regiao;
      if (current.includes(origin)) {
        return { ...prev, regiao: current.filter(o => o !== origin) };
      } else {
        return { ...prev, regiao: [...current, origin] };
      }
    });
  };

  const formatNumber = (num: number) => new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 }).format(num);

  const renderCell = (colId: ColumnId, item: Carga) => {
    switch (colId) {
      case 'status':
        return item.isNew ? (
          <span className="inline-flex items-center px-2 py-1 rounded text-xs font-bold bg-moss-900 text-moss-400 border border-moss-800">
            NOVA
          </span>
        ) : <span className="text-stone-600 text-xs">-</span>;
      case 'dt':
        return (
          <>
            <div className="font-mono text-stone-200 font-medium">{item.dt}</div>
            <div className="text-xs text-stone-500 mt-1 flex items-center gap-1">
              <Clock size={10} />
              {item.data_hora}
            </div>
          </>
        );
      case 'regiao':
        return (
          <>
            <div className="text-stone-300 font-medium">{item.regiao}</div>
            <div className="text-xs text-stone-500 mt-1 truncate max-w-[200px]" title={item.origem}>
              {item.origem}
            </div>
          </>
        );
      case 'cliente':
        return (
          <div className="max-w-[300px]">
            <div className="text-stone-300 truncate" title={item.clientes}>
              {item.clientes}
            </div>
            <div className="text-xs text-stone-500 mt-1 flex items-center gap-1">
              <MapPin size={10} />
              {item.municipio} - {item.uf}
            </div>
          </div>
        );
      case 'peso':
        return <span className="font-mono text-stone-300">{item.peso}</span>;
      case 'acoes':
        return (
          <div className="text-center">
            <button 
              onClick={() => setSelectedCarga(item)}
              className="p-2 text-stone-400 hover:text-moss-400 hover:bg-moss-900/20 rounded-lg transition-colors"
              title="Ver detalhes"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-200 font-sans pb-10">
      
      {/* Navbar */}
      <header className="bg-stone-950/80 backdrop-blur-md border-b border-stone-800 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-moss-700 rounded-lg flex items-center justify-center text-white shadow-[0_0_15px_rgba(63,98,18,0.5)]">
              <Truck size={18} />
            </div>
            <h1 className="text-xl font-bold text-stone-100 tracking-tight">Monitor de Cargas <span className="text-moss-600">Portal</span></h1>
          </div>
          
          <div className="flex items-center gap-4 text-sm text-stone-500">
            <div className="hidden md:flex items-center gap-2">
              <Clock size={14} />
              <span>Atualizado: {lastUpdate.toLocaleTimeString()}</span>
            </div>
            <button 
              onClick={() => loadData(true)}
              className={`p-2 rounded-full hover:bg-stone-800 text-stone-400 hover:text-white transition-all ${loading ? 'animate-spin text-moss-500' : ''}`}
              title="Recarregar"
            >
              <RefreshCw size={18} />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard 
            title="Cargas Ativas" 
            value={stats.totalCargas} 
            icon={Truck} 
            description="Total de cargas listadas no portal"
          />
          <StatCard 
            title="Peso Total (kg)" 
            value={formatNumber(stats.totalPeso)} 
            icon={Weight} 
            description="Soma total do peso das cargas"
          />
          <StatCard 
            title="Novas Cargas" 
            value={stats.totalNovas} 
            icon={AlertCircle} 
            description="Identificadas recentemente"
            accentColor="text-moss-500"
          />
        </div>

        {/* Global Toolbar */}
        <div className="flex justify-between items-center mb-4">
           {/* Global Search */}
           <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" size={16} />
              <input 
                type="text"
                placeholder="Busca rápida global..."
                value={globalFilter}
                onChange={e => setGlobalFilter(e.target.value)}
                className="bg-stone-900 border border-stone-800 rounded-lg pl-9 pr-4 py-2 text-sm text-stone-200 focus:border-moss-600 focus:outline-none w-64"
              />
           </div>

           {/* Column Config Button */}
           <div className="relative">
             <button 
               onClick={() => setShowColumnMenu(!showColumnMenu)}
               className="flex items-center gap-2 px-4 py-2 bg-stone-900 border border-stone-800 rounded-lg hover:bg-stone-800 hover:text-white transition-colors text-sm font-medium"
             >
               <Settings size={16} />
               Colunas
             </button>
             
             {/* Dropdown Menu */}
             {showColumnMenu && (
               <>
                 <div className="fixed inset-0 z-10" onClick={() => setShowColumnMenu(false)} />
                 <div className="absolute right-0 mt-2 w-56 bg-stone-900 border border-stone-700 rounded-lg shadow-xl z-20 p-2">
                   <h4 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2 px-2">Mostrar/Ocultar</h4>
                   <div className="space-y-1">
                     {columns.map(col => (
                       <button
                         key={col.id}
                         onClick={() => toggleColumnVisibility(col.id)}
                         className="w-full flex items-center justify-between px-2 py-2 text-sm rounded hover:bg-stone-800 transition-colors"
                       >
                         <span className="text-stone-300">{col.label}</span>
                         {col.visible ? <Eye size={14} className="text-moss-500" /> : <EyeOff size={14} className="text-stone-600" />}
                       </button>
                     ))}
                   </div>
                 </div>
               </>
             )}
           </div>
        </div>

        {/* Dynamic Table */}
        <div className="bg-stone-900 border border-stone-800 rounded-xl shadow-xl overflow-hidden pb-32">
          <div className="overflow-x-auto min-h-[400px]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-stone-950 border-b border-stone-800">
                  {columns.map((col, index) => {
                    if (!col.visible) return null;
                    return (
                      <th 
                        key={col.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, index)}
                        onDragEnter={(e) => handleDragEnter(e, index)}
                        onDragOver={handleDragOver}
                        onDrop={handleDrop}
                        className={`
                          p-4 font-semibold text-xs uppercase tracking-wider text-stone-400 
                          cursor-move hover:bg-stone-900 transition-colors select-none relative group
                          ${draggingColumn === index ? 'opacity-50 bg-stone-800' : ''}
                        `}
                        style={{ minWidth: col.id === 'cliente' ? '250px' : '120px' }}
                      >
                        {/* Header Label Row */}
                        <div className="flex items-center justify-between mb-3">
                           <span>{col.label}</span>
                           <GripHorizontal size={14} className="text-stone-700 group-hover:text-stone-500" />
                        </div>

                        {/* Column Specific Filter Input */}
                        <div className="relative" onMouseDown={e => e.stopPropagation() /* Prevent drag when clicking input */}>
                          {col.id === 'status' ? (
                            <select 
                              value={colFilters.status}
                              onChange={e => setColFilters(prev => ({ ...prev, status: e.target.value }))}
                              className="w-full bg-stone-900 border border-stone-700 text-stone-300 text-xs rounded px-2 py-1.5 focus:border-moss-600 focus:outline-none appearance-none cursor-pointer"
                            >
                              <option value="all">Todos</option>
                              <option value="new">Novas</option>
                              <option value="normal">Normais</option>
                            </select>
                          ) : col.id === 'regiao' ? (
                            <div className="relative" ref={originMenuRef}>
                                <button
                                  onClick={() => setShowOriginMenu(!showOriginMenu)}
                                  className={`w-full bg-stone-900 border text-stone-300 text-xs rounded px-2 py-1.5 flex justify-between items-center
                                    ${showOriginMenu ? 'border-moss-600 ring-1 ring-moss-600' : 'border-stone-700 hover:border-stone-600'}`}
                                >
                                  <span className="truncate">
                                    {colFilters.regiao.length === 0 
                                      ? 'Todas' 
                                      : `${colFilters.regiao.length} selecionada(s)`}
                                  </span>
                                  <ChevronDown size={12} className="text-stone-500 ml-1" />
                                </button>
                                
                                {showOriginMenu && (
                                  <div className="absolute left-0 top-full mt-1 w-64 bg-stone-900 border border-stone-700 rounded-lg shadow-xl z-50 max-h-60 overflow-y-auto">
                                    <div className="p-1">
                                      {uniqueOrigins.map(origin => {
                                        const isSelected = colFilters.regiao.includes(origin);
                                        return (
                                          <div 
                                            key={origin} 
                                            onClick={() => toggleOriginFilter(origin)}
                                            className="flex items-center px-2 py-2 hover:bg-stone-800 cursor-pointer rounded"
                                          >
                                            <div className={`w-4 h-4 rounded border mr-2 flex items-center justify-center transition-colors
                                              ${isSelected ? 'bg-moss-600 border-moss-600' : 'border-stone-600 bg-stone-950'}`}>
                                              {isSelected && <Check size={10} className="text-white" />}
                                            </div>
                                            <span className={`text-xs truncate ${isSelected ? 'text-white' : 'text-stone-300'}`}>
                                              {origin}
                                            </span>
                                          </div>
                                        );
                                      })}
                                      {uniqueOrigins.length === 0 && (
                                        <div className="p-2 text-stone-500 text-xs text-center">Nenhuma origem disponível</div>
                                      )}
                                    </div>
                                  </div>
                                )}
                            </div>
                          ) : col.id === 'acoes' ? (
                            <div className="h-[26px]" /> // Spacer
                          ) : (
                            <input 
                              type="text"
                              value={colFilters[col.id as keyof Omit<ColumnFilters, 'regiao'>] || ''}
                              onChange={e => setColFilters(prev => ({ ...prev, [col.id]: e.target.value }))}
                              placeholder="Filtrar..."
                              className="w-full bg-stone-900 border border-stone-700 text-stone-300 text-xs rounded px-2 py-1.5 focus:border-moss-600 focus:outline-none placeholder:text-stone-600"
                            />
                          )}
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800">
                {filteredData.length > 0 ? (
                  filteredData.map((item) => (
                    <tr 
                      key={item.dt} 
                      className={`group transition-colors hover:bg-stone-800/50 ${item.isNew ? 'bg-moss-900/10' : ''}`}
                    >
                      {columns.map(col => {
                        if (!col.visible) return null;
                        return (
                          <td key={`${item.dt}-${col.id}`} className={`p-4 align-top ${col.id === 'peso' ? 'text-right' : ''}`}>
                            {renderCell(col.id, item)}
                          </td>
                        );
                      })}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={columns.filter(c => c.visible).length} className="p-8 text-center text-stone-500">
                      Nenhuma carga encontrada com os filtros atuais.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          {/* Table Footer */}
          <div className="bg-stone-950 border-t border-stone-800 p-3 text-xs text-stone-500 flex justify-between items-center">
            <span>Mostrando {filteredData.length} de {data.length} registros</span>
            {filteredData.length > 20 && (
              <span className="italic">Role para ver mais</span>
            )}
          </div>
        </div>
      </main>

      {/* Details Modal */}
      <Modal 
        isOpen={!!selectedCarga} 
        onClose={() => setSelectedCarga(null)} 
        data={selectedCarga} 
      />
    </div>
  );
}

export default App;