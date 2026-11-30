
'use client';

import { useState, type FormEvent } from 'react';
import { useParams } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { useVaccines } from '@/hooks/useVaccines';
import { vaccinesService } from '@/services/vaccines.service';
import { ApiError } from '@/lib/api';
import { VaccineItem } from '@/components/vaccines/VaccineItem';

type Filter = 'all' | 'upcoming' | 'overdue' | 'withoutNextDose';

export default function VaccinesPage() {
  const params = useParams<{ id: string }>();
  const petId = Number(params.id);

  const { user } = useAuth();
  const { vaccines, loading, error, refetch } = useVaccines(
    Number.isInteger(petId) && petId > 0 ? petId : null
  );

  const [filter, setFilter] = useState<Filter>('all');
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [applicationDate, setApplicationDate] = useState('');
  const [nextDoseDate, setNextDoseDate] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [success, setSuccess] = useState('');

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const isOverdue = (date: string | null) =>
    date !== null && new Date(date) < today;

  const isUpcoming = (date: string | null) =>
    date !== null && new Date(date) >= today;

  const overdueVaccines = vaccines.filter((v) =>
    isOverdue(v.nextDoseDate)
  );

  const upcomingVaccines = vaccines.filter((v) =>
    isUpcoming(v.nextDoseDate)
  );

  const nextVaccine = [...upcomingVaccines].sort(
    (a, b) =>
      new Date(a.nextDoseDate!).getTime() -
      new Date(b.nextDoseDate!).getTime()
  )[0];

  const filteredVaccines = vaccines.filter((vaccine) => {
    if (filter === 'upcoming') return isUpcoming(vaccine.nextDoseDate);
    if (filter === 'overdue') return isOverdue(vaccine.nextDoseDate);
    if (filter === 'withoutNextDose') return vaccine.nextDoseDate === null;
    return true;
  });

  const filters: { label: string; value: Filter }[] = [
    { label: 'Todas', value: 'all' },
    { label: 'Próximas', value: 'upcoming' },
    { label: 'Vencidas', value: 'overdue' },
    { label: 'Sin próxima dosis', value: 'withoutNextDose' },
  ];

  const isVeterinarian = user?.role?.name === 'veterinarian';

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError('');
    setSuccess('');

    if (nextDoseDate && nextDoseDate <= applicationDate) {
      setFormError(
        'La próxima dosis debe ser posterior a la fecha de aplicación.'
      );
      return;
    }

    try {
      setSubmitting(true);

      await vaccinesService.create({
        name: name.trim(),
        petId,
        applicationDate,
        ...(nextDoseDate ? { nextDoseDate } : {}),
      });

      setName('');
      setApplicationDate('');
      setNextDoseDate('');
      setShowForm(false);
      setSuccess('La vacuna se registró correctamente.');
      refetch();
    } catch (err) {
      setFormError(
        err instanceof ApiError
          ? err.message
          : 'No se pudo registrar la vacuna.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (!Number.isInteger(petId) || petId <= 0) {
    return <p className="text-red-600">El identificador de la mascota no es válido.</p>;
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Vacunas</h1>
          <p className="mt-1 text-sm text-navy-500">
            Historial de vacunación de tu mascota
          </p>
        </div>

        {isVeterinarian && (
          <button
            type="button"
            onClick={() => {
              setShowForm(!showForm);
              setFormError('');
              setSuccess('');
            }}
            className="rounded-xl bg-navy-700 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-500"
          >
            {showForm ? 'Cancelar' : '+ Registrar vacuna'}
          </button>
        )}
      </div>

      {success && (
        <p className="rounded-xl bg-green-50 p-3 text-sm text-green-700">
          {success}
        </p>
      )}

      {isVeterinarian && showForm && (
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-navy-100 bg-white p-5 shadow-sm"
        >
          <h2 className="text-lg font-semibold text-navy-900">
            Registrar vacuna
          </h2>

          <div className="space-y-1">
            <label htmlFor="vaccine-name" className="text-sm font-medium">
              Nombre de la vacuna
            </label>
            <input
              id="vaccine-name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej. Rabia"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <label htmlFor="application-date" className="text-sm font-medium">
                Fecha de aplicación
              </label>
              <input
                id="application-date"
                type="date"
                required
                value={applicationDate}
                onChange={(e) => setApplicationDate(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="next-dose" className="text-sm font-medium">
                Próxima dosis (opcional)
              </label>
              <input
                id="next-dose"
                type="date"
                min={applicationDate || undefined}
                value={nextDoseDate}
                onChange={(e) => setNextDoseDate(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2"
              />
            </div>
          </div>

          {formError && (
            <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
              {formError}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="rounded-xl bg-navy-700 px-5 py-2 text-sm font-semibold text-white disabled:opacity-50"
          >
            {submitting ? 'Guardando...' : 'Guardar vacuna'}
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <article className="rounded-2xl border border-navy-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-navy-500">Vacunas registradas</p>
          <p className="mt-2 text-3xl font-bold text-navy-900">
            {vaccines.length}
          </p>
        </article>

        <article className="rounded-2xl border border-navy-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-navy-500">Próximas dosis</p>
          <p className="mt-2 text-3xl font-bold text-blue-600">
            {upcomingVaccines.length}
          </p>
          {nextVaccine && (
            <p className="mt-1 text-xs text-navy-500">
              {nextVaccine.name}: {new Date(nextVaccine.nextDoseDate!).toLocaleDateString('es-CO')}
            </p>
          )}
        </article>

        <article className="rounded-2xl border border-navy-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-navy-500">Vacunas vencidas</p>
          <p className="mt-2 text-3xl font-bold text-red-600">
            {overdueVaccines.length}
          </p>
        </article>
      </div>

      <div className="space-y-4 rounded-2xl border border-navy-100 bg-white p-5 shadow-sm">
        <div>
          <h2 className="text-lg font-semibold text-navy-900">
            Historial de vacunas
          </h2>
          <p className="text-sm text-navy-500">
            Consulta las vacunas aplicadas y sus próximas dosis.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setFilter(item.value)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                filter === item.value
                  ? 'bg-navy-700 text-white'
                  : 'bg-slate-100 text-navy-700 hover:bg-slate-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {loading && (
          <p className="py-6 text-center text-sm text-navy-500">
            Cargando vacunas...
          </p>
        )}

        {!loading && error && (
          <p className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
            {error}
          </p>
        )}

        {!loading && !error && filteredVaccines.length === 0 && (
          <p className="py-8 text-center text-sm text-navy-500">
            No hay vacunas para mostrar en este filtro.
          </p>
        )}

        {!loading && !error && filteredVaccines.length > 0 && (
          <ul>
            {filteredVaccines.map((vaccine) => (
              <VaccineItem key={vaccine.id} vaccine={vaccine} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
