import React from 'react';
import TopPanel from '../ui/TopPanel';

// Mock data for the dashboard
const sellerProducts = [
  { id: 'p1', title: 'Guía de Marketing', sales: 15, comments: 2, affiliate: true, commission: 15 },
  { id: 'p2', title: 'Meditaciones Guiadas', sales: 8, comments: 1, affiliate: false, commission: 0 },
];

const SalesDashboardModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  return (
    <TopPanel title="Panel de Ventas y Rendimiento" onClose={onClose}>
      <div className="space-y-6">
        {/* Stats */}
        <div>
          <h4 className="font-semibold text-lg text-navy mb-3">Estadísticas Rápidas</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 border rounded-lg bg-gray-50">
              <p className="text-sm text-gray-500">Ingresos (30 días)</p>
              <p className="text-2xl font-bold text-navy">6,850.00 CUP</p>
            </div>
            <div className="p-4 border rounded-lg bg-gray-50">
              <p className="text-sm text-gray-500">Ventas Totales</p>
              <p className="text-2xl font-bold text-navy">23</p>
            </div>
          </div>
        </div>

        {/* Product List */}
        <div>
          <h4 className="font-semibold text-lg text-navy mb-3">Rendimiento de Productos</h4>
          <div className="border rounded-lg overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Producto</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ventas</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Comentarios</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Afiliación</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {sellerProducts.map(p => (
                  <tr key={p.id}>
                    <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">{p.title}</td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">{p.sales}</td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">{p.comments}</td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm">
                      {p.affiliate ? 
                        <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">{p.commission}% Activa</span> : 
                        <span className="px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800">Inactiva</span>
                      }
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm font-medium">
                      <a href="#" className="text-teal hover:text-opacity-80">Editar</a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Estos son datos de ejemplo. La información real se cargaría desde la API del backend.
          </p>
        </div>
      </div>
    </TopPanel>
  );
};

export default SalesDashboardModal;