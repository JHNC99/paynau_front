import type { Client } from "../types";

interface ClientTableProps {
  clients: Client[];
  onDelete?: (id: string) => void;
  onEdit?: (p: Client) => void;
}

export default function ClientTable({
  clients,
  onDelete,
  onEdit,
}: ClientTableProps) {
  return (
    <div className="relative overflow-x-auto shadow-md sm:rounded-lg min-h-[750px] bg-[#00e5bf]/3">
      <table className="w-full text-sm text-left text-gray-600">
        <thead className="text-xs uppercase bg-[#00e5bf]/10">
          <tr>
            <th scope="col" className="px-4 py-2">
              Nombre
            </th>
            <th scope="col" className="px-4 py-2">
              Email
            </th>
            <th scope="col" className="px-4 py-2">
              Teléfono
            </th>
            <th scope="col" className="px-4 py-2">
              Fecha Nacimiento
            </th>
            <th scope="col" className="px-4 py-2">
              Género
            </th>
            <th scope="col" className="px-4 py-2">
              Dirección
            </th>
            <th scope="col" className="px-4 py-2">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody>
          {clients.map((p, i) => (
            <tr
              key={p.id}
              className={`border-b border-gray-200 h-14 ${
                i % 2 === 0 ? "bg-white" : "bg-[#00e5bf]/5"
              }`}
            >
              <th
                scope="row"
                className="px-4 py-2 font-medium text-gray-900 whitespace-nowrap"
              >
                {p.first_name} {p.last_name}
              </th>
              <td className="px-4 py-2">{p.email}</td>
              <td className="px-4 py-2">{p.phone}</td>
              <td className="px-4 py-2">{p.birth_date}</td>
              <td className="px-4 py-2">{p.gender.name}</td>
              <td className="px-4 py-2">{p.address}</td>
              <td className="px-4 py-2 flex gap-3">
                {onEdit && (
                  <button
                    onClick={() => onEdit(p)}
                    className="font-medium text-[#00e5bf] hover:text-[#30da55] cursor-pointer"
                  >
                    Editar
                  </button>
                )}
                {onDelete && (
                  <button
                    onClick={() => onDelete(p.id ?? "")}
                    className="font-medium text-red-500 hover:text-red-700 cursor-pointer"
                  >
                    Eliminar
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
