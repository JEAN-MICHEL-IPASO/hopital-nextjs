import { useState} from 'react';

export default function NewConsultation() {
  const [patientId, setPatientId] = useState('');
  const [motif, setMotif] = useState('');
  const [observation, setObservation] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/consultations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json'},
      body: JSON.stringify({ patientId, motif, observation}),
});
    if (res.ok) alert('Consultation enregistrée ✅');
};

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Nouvelle consultation</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="ID du patient"
          value={patientId}
          onChange={(e) => setPatientId(e.target.value)}
className="w-full border p-2"
        />
        <input
          type="text"
          placeholder="Motif de consultation"
          value={motif}
          onChange={(e) => setMotif(e.target.value)}
          className="w-full border p-2"
        />
        <textarea
          placeholder="Observations"
          value={observation}
          onChange={(e) => setObservation(e.target.value)}
          className="w-full border p-2"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          Enregistrer
        </button>
      </form>
    </div>
);
}
