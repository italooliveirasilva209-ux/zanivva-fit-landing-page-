import React, { useState } from 'react';
import { PACKAGES, WHATSAPP_NUMBER } from '../constants';
import { Pricing } from './Pricing';
import { Button } from './Button';
import { Send, MapPin, Calendar, User, Phone, CheckCircle } from 'lucide-react';
import { FormData } from '../types';

export const OrderForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    packageId: 4, // Default to best value
    fullName: '',
    whatsapp: '',
    email: '',
    deliveryDate: '',
    address: '',
    number: '',
    complement: '',
    neighborhood: '',
    city: '',
    observations: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePackageSelect = (id: number) => {
    setFormData(prev => ({ ...prev, packageId: id }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const selectedPkg = PACKAGES.find(p => p.id === formData.packageId);
    const packageName = selectedPkg ? `${selectedPkg.items} Peça(s) - R$ ${selectedPkg.price.toFixed(2)}` : 'Não identificado';

    const message = `
NOVO AGENDAMENTO RECEBIDO!

Pacote escolhido: ${packageName}
Nome: ${formData.fullName}
WhatsApp: ${formData.whatsapp}
Email: ${formData.email}
Data da entrega: ${formData.deliveryDate}
Endereço: Rua ${formData.address}, nº ${formData.number}, complemento ${formData.complement}, bairro ${formData.neighborhood}, cidade ${formData.city}
Observações: ${formData.observations}
    `.trim();

    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    
    window.open(url, '_blank');
  };

  return (
    <>
      <Pricing selectedPackage={formData.packageId} onSelect={handlePackageSelect} />
      
      <section id="agendar" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="bg-brand-orange p-6 text-center text-white">
              <h2 className="text-3xl font-black uppercase">Finalizar Agendamento</h2>
              <p className="opacity-90 mt-2">Preencha os dados abaixo. Pagamento apenas na entrega!</p>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              
              {/* Personal Info */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-gray-800 border-b pb-2 flex items-center gap-2">
                  <User size={20} className="text-brand-orange" />
                  Seus Dados
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo *</label>
                    <input 
                      required
                      type="text" 
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full border-gray-300 border rounded-lg p-3 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none"
                      placeholder="João da Silva"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp *</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3.5 text-gray-400" size={18}/>
                      <input 
                        required
                        type="tel" 
                        name="whatsapp"
                        value={formData.whatsapp}
                        onChange={handleChange}
                        className="w-full border-gray-300 border rounded-lg p-3 pl-10 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none"
                        placeholder="(00) 00000-0000"
                      />
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email (Opcional)</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full border-gray-300 border rounded-lg p-3 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none"
                      placeholder="seuemail@exemplo.com"
                    />
                  </div>
                </div>
              </div>

              {/* Delivery Info */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-gray-800 border-b pb-2 flex items-center gap-2">
                  <MapPin size={20} className="text-brand-orange" />
                  Endereço de Entrega
                </h3>
                
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Data Preferencial da Entrega</label>
                   <div className="relative">
                      <Calendar className="absolute left-3 top-3.5 text-gray-400" size={18}/>
                      <input 
                        type="date"
                        name="deliveryDate"
                        value={formData.deliveryDate}
                        onChange={handleChange}
                        className="w-full border-gray-300 border rounded-lg p-3 pl-10 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none"
                      />
                   </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Rua/Avenida *</label>
                    <input 
                      required
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      className="w-full border-gray-300 border rounded-lg p-3 outline-none focus:ring-brand-orange focus:ring-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Número *</label>
                    <input 
                      required
                      type="text"
                      name="number"
                      value={formData.number}
                      onChange={handleChange}
                      className="w-full border-gray-300 border rounded-lg p-3 outline-none focus:ring-brand-orange focus:ring-2"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Bairro *</label>
                    <input 
                      required
                      type="text"
                      name="neighborhood"
                      value={formData.neighborhood}
                      onChange={handleChange}
                      className="w-full border-gray-300 border rounded-lg p-3 outline-none focus:ring-brand-orange focus:ring-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Cidade *</label>
                    <input 
                      required
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      className="w-full border-gray-300 border rounded-lg p-3 outline-none focus:ring-brand-orange focus:ring-2"
                    />
                  </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Complemento</label>
                    <input 
                      type="text"
                      name="complement"
                      value={formData.complement}
                      onChange={handleChange}
                      className="w-full border-gray-300 border rounded-lg p-3 outline-none focus:ring-brand-orange focus:ring-2"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Observações (Opcional)</label>
                    <textarea 
                      name="observations"
                      value={formData.observations}
                      onChange={handleChange}
                      rows={3}
                      className="w-full border-gray-300 border rounded-lg p-3 outline-none focus:ring-brand-orange focus:ring-2"
                    />
                </div>
              </div>

              <div className="pt-4">
                <Button type="submit" fullWidth pulse className="text-xl py-5 bg-green-600 hover:bg-green-700">
                   <Send className="mr-2" /> CONFIRMAR AGENDAMENTO
                </Button>
                <p className="text-center text-xs text-gray-500 mt-4 flex items-center justify-center gap-1">
                  <CheckCircle size={14} className="text-green-500"/> Seus dados estão seguros. Você será redirecionado para o WhatsApp.
                </p>
              </div>

            </form>
          </div>
        </div>
      </section>
    </>
  );
};