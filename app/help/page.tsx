'use client';

import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Search, HelpCircle, MessageCircle } from 'lucide-react';
import { useState } from 'react';

export default function HelpPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const faqs = [
    {
      question: '¿Cómo registrar una ronda?',
      answer: 'Ve al módulo de Rondas, selecciona "Nueva Ronda" e ingresa los detalles del control. El sistema validará automáticamente los checkpoints.',
    },
    {
      question: '¿Cómo generar una nómina?',
      answer: 'En el módulo de Nómina, selecciona el período y haz clic en "Generar Planilla". El sistema calculará automáticamente las horas y extras.',
    },
    {
      question: '¿Cómo reportar una emergencia?',
      answer: 'Usa el botón de Pánico en el módulo de Emergencias. Se notificará inmediatamente a todos los supervisores disponibles.',
    },
    {
      question: '¿Cómo exportar un reporte?',
      answer: 'En cualquier módulo, selecciona los datos que deseas exportar y haz clic en el botón de Descargar. Puedes elegir formato PDF o Excel.',
    },
  ];

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Centro de Ayuda</h1>
        <p className="text-gray-600">
          Encuentra respuestas a preguntas frecuentes y obtén soporte
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        <Input
          placeholder="Busca tu pregunta aquí..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-12 py-3"
        />
      </div>

      {/* FAQs */}
      <div className="space-y-4">
        {filteredFaqs.map((faq, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardBody className="cursor-pointer group">
              <div className="flex items-start gap-4">
                <HelpCircle className="text-blue-600 flex-shrink-0 mt-1" size={20} />
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {faq.question}
                  </p>
                  <p className="text-gray-600 mt-2 text-sm">{faq.answer}</p>
                </div>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>

      {filteredFaqs.length === 0 && (
        <div className="text-center py-12">
          <HelpCircle className="text-gray-400 mx-auto mb-4" size={48} />
          <p className="text-lg font-semibold text-gray-900 mb-2">
            No encontramos resultados
          </p>
          <p className="text-gray-600">
            Intenta con otros términos de búsqueda
          </p>
        </div>
      )}

      {/* Contact Support */}
      <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
        <CardHeader>
          <h3 className="font-semibold text-gray-900 flex items-center gap-2">
            <MessageCircle className="text-blue-600" size={20} />
            ¿No encontraste lo que buscas?
          </h3>
        </CardHeader>
        <CardBody>
          <p className="text-gray-700 mb-4">
            Nuestro equipo de soporte está disponible para ayudarte
          </p>
          <div className="space-y-2 text-sm">
            <p>
              <span className="font-medium">Email:</span> support@securitypro.com
            </p>
            <p>
              <span className="font-medium">Teléfono:</span> +34 91 555 0000
            </p>
            <p>
              <span className="font-medium">Horario:</span> Lunes a Viernes, 9:00 - 18:00
            </p>
          </div>
        </CardBody>
      </Card>

      {/* Documentation */}
      <div className="grid grid-cols-3 gap-6">
        <Card hover>
          <CardBody className="text-center">
            <p className="text-3xl mb-2">📚</p>
            <p className="font-semibold text-gray-900">Documentación</p>
            <p className="text-sm text-gray-600 mt-2">
              Guías detalladas de cada módulo
            </p>
          </CardBody>
        </Card>
        <Card hover>
          <CardBody className="text-center">
            <p className="text-3xl mb-2">🎥</p>
            <p className="font-semibold text-gray-900">Tutoriales</p>
            <p className="text-sm text-gray-600 mt-2">
              Videos paso a paso
            </p>
          </CardBody>
        </Card>
        <Card hover>
          <CardBody className="text-center">
            <p className="text-3xl mb-2">💬</p>
            <p className="font-semibold text-gray-900">Chat en Vivo</p>
            <p className="text-sm text-gray-600 mt-2">
              Habla con un experto ahora
            </p>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
