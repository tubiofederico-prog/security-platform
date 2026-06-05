'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Shield } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-xl shadow-2xl p-8">
          <Link href="/auth/login" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-8">
            <ArrowLeft size={18} />
            <span className="text-sm font-medium">Volver al login</span>
          </Link>

          {!submitted ? (
            <>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                Recuperar Contraseña
              </h1>
              <p className="text-gray-600 mb-8">
                Ingresa tu correo electrónico y te enviaremos un enlace para recuperar tu contraseña.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <Input
                  label="Correo Electrónico"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@email.com"
                  required
                />

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                >
                  Enviar Enlace de Recuperación
                </Button>
              </form>
            </>
          ) : (
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="text-green-600" size={32} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Correo Enviado
              </h2>
              <p className="text-gray-600 mb-8">
                Hemos enviado un enlace de recuperación a <strong>{email}</strong>
              </p>
              <p className="text-sm text-gray-600 mb-6">
                Revisa tu bandeja de entrada y sigue las instrucciones para restablecer tu contraseña.
              </p>
              <Link href="/auth/login">
                <Button variant="primary" className="w-full">
                  Volver al Login
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
