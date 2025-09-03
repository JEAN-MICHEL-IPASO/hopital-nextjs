export default function PatientsList() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Liste des patients</h1>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2">Nom</th>
            <th className="p-2">Âge</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {/* Exemple statique */}
          <tr>
            <td className="p-2">Jean Dupont</td>
            <td className="p-2">45</td>
            <td className="p-2">
              <a href="/patients/1" className="text-blue-500 underline">Voir</a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
);
}


