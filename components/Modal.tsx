import React from 'react';
import { X, Package, MapPin, Calendar, Truck, User } from 'lucide-react';
import { Carga } from '../types';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: Carga | null;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, data }) => {
  if (!isOpen || !data) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-stone-900 border border-stone-800 w-full max-w-3xl rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-stone-950 p-4 border-b border-stone-800 flex justify-between items-center sticky top-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-moss-900/50 rounded-lg text-moss-500">
              <Package size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Detalhes da Carga</h2>
              <p className="text-xs text-stone-400 font-mono">DT: {data.dt}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="text-stone-400 hover:text-white p-2 hover:bg-stone-800 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6 space-y-6">
          
          {/* Main Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-stone-950/50 p-4 rounded-lg border border-stone-800/50">
              <div className="flex items-center gap-2 mb-2 text-moss-500">
                <Truck size={16} />
                <span className="text-xs font-bold uppercase tracking-wider">Origem</span>
              </div>
              <p className="text-stone-200 font-medium">{data.origem}</p>
              <p className="text-stone-500 text-sm">{data.data_hora}</p>
            </div>

            <div className="bg-stone-950/50 p-4 rounded-lg border border-stone-800/50">
              <div className="flex items-center gap-2 mb-2 text-moss-500">
                <MapPin size={16} />
                <span className="text-xs font-bold uppercase tracking-wider">Destino</span>
              </div>
              <p className="text-stone-200 font-medium">{data.municipio} - {data.uf}</p>
              <p className="text-stone-500 text-sm">{data.regiao}</p>
            </div>

            <div className="bg-stone-950/50 p-4 rounded-lg border border-stone-800/50 md:col-span-2">
              <div className="flex items-center gap-2 mb-2 text-moss-500">
                <User size={16} />
                <span className="text-xs font-bold uppercase tracking-wider">Cliente(s)</span>
              </div>
              <p className="text-stone-200">{data.clientes}</p>
            </div>
          </div>

          {/* Items Table */}
          <div>
            <h3 className="text-sm font-bold text-stone-300 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Package size={16} className="text-moss-600" /> 
              Itens da Carga
            </h3>
            <div className="overflow-x-auto rounded-lg border border-stone-800">
              <table className="w-full text-sm text-left">
                <thead className="bg-stone-950 text-stone-400">
                  <tr>
                    <th className="px-4 py-3 font-medium">Material</th>
                    <th className="px-4 py-3 font-medium">Descrição</th>
                    <th className="px-4 py-3 font-medium text-right">Qtd</th>
                    <th className="px-4 py-3 font-medium text-center">Unid</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-800 bg-stone-900">
                  {data.itens_material.length > 0 ? (
                    data.itens_material.map((item, idx) => (
                      <tr key={idx} className="hover:bg-stone-800/50 transition-colors">
                        <td className="px-4 py-3 font-mono text-stone-300">{item.material}</td>
                        <td className="px-4 py-3 text-stone-200">{item.descricao}</td>
                        <td className="px-4 py-3 text-right text-stone-200 font-medium">{item.quantidade}</td>
                        <td className="px-4 py-3 text-center text-stone-400 text-xs">{item.unidade}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} className="px-4 py-8 text-center text-stone-500 italic">
                        Nenhum item detalhado encontrado.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-stone-950 border-t border-stone-800 flex justify-end">
          <button 
            onClick={onClose}
            className="px-6 py-2 bg-stone-800 hover:bg-stone-700 text-white rounded-lg transition-colors font-medium text-sm"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;