import React from 'react';
import Button from '../ui/Button';
import TopPanel from '../ui/TopPanel';

const AccountModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  return (
    <TopPanel title="Mi Cuenta" onClose={onClose}>
      <div className="space-y-6 max-w-lg mx-auto">
        <div className="p-4 border rounded-lg bg-blue-50">
            <h4 className="font-semibold text-navy">Plan de Promoción</h4>
            <p className="text-sm text-gray-600 mt-1">Tu plan actual expira en <strong>75 días</strong>.</p>
            <Button variant="primary" className="w-full mt-3 text-sm">Renovar Promoción</Button>
        </div>

        <div className="p-4 border rounded-lg">
            <h4 className="font-semibold text-navy">Información de Perfil</h4>
            <div className="mt-3 space-y-4">
                 <div>
                    <label htmlFor="name" className="text-sm font-medium text-gray-700">Nombre</label>
                    <input id="name" type="text" className="mt-1 w-full border border-gray-300 rounded-lg p-2 focus:ring-teal focus:border-teal" defaultValue="Vendedor Ejemplo" />
                </div>
                 <div>
                    <label htmlFor="email" className="text-sm font-medium text-gray-700">Email</label>
                    <input id="email" type="email" readOnly className="mt-1 w-full border border-gray-300 rounded-lg p-2 bg-gray-100 focus:outline-none" defaultValue="vendedor@clickall.dev" />
                </div>
                <Button variant="secondary" className="w-full text-sm">Guardar Cambios</Button>
            </div>
        </div>
      </div>
    </TopPanel>
  );
};

export default AccountModal;