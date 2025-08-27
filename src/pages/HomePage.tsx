import { useEffect, useState } from "react";
import ClientPanel from "../features/clients/components/ClientPanel";
import ClientTable from "../features/clients/components/ClientTable";
import { useAppSelector, useAppDispatch } from "../app/hooks";
import { fetchClientsAsync, createClientAsync, updateClientAsync, deleteClientAsync, fetchClientGenderAsync, addClient, updateClient } from "../features/clients/clientsSlice";
import type { Client, ClientRequest } from "../features/clients/types";
import { addAlert } from "../features/alert/alertSlice";


export default function HomePage() {
  const dispatch = useAppDispatch();
  const clients = useAppSelector((state) => state.clients.clients);

  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | undefined>(undefined);

  useEffect(() => {
    dispatch(fetchClientsAsync());
    dispatch(fetchClientGenderAsync());
  }, [dispatch]);

  const handleAdd = () => {
    setEditingClient(undefined);
    setIsPanelOpen(true);
  };

  const handleEdit = (client: Client) => {
    setEditingClient(client);
    setIsPanelOpen(true);
  };

  const handleSubmit = (client: ClientRequest) => {
    if (editingClient) {
      dispatch(updateClient(client))
      dispatch(updateClientAsync(client))
        .unwrap()
        .then(() => {
          dispatch(addAlert({ message: "Cliente actualizado", type: "success" }));
        })
        .catch(() => {
          dispatch(addAlert({ message: "Error al actualizar la cliente", type: "error" }));
        });
    } else {
      // crear
      dispatch(addClient(client))
      dispatch(createClientAsync(client))
        .unwrap()
        .then(() => {
          dispatch(addAlert({ message: "Cliente creado", type: "success" }));
        })
        .catch(() => {
          dispatch(addAlert({ message: "Error al crear la cliente", type: "error" }));
        });
    }
  };
  
  
  
  const handleDelete = (id: string) => {
    dispatch(deleteClientAsync(id));
  };

  return (
    <div className="w-6xl mx-auto pt-10 px-5">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold ">Lista de Clientes</h1>
        <button onClick={handleAdd} className="bg-gradient-to-r from-[#00e5bf] to-[#30da55] text-white px-12 py-2 rounded-4xl cursor-pointer font-semibold h-12">
          AGREGAR CLIENTE
        </button>
      </div>

      <ClientTable clients={clients} onDelete={handleDelete} onEdit={handleEdit} />

      <ClientPanel
        client={editingClient}
        isOpen={isPanelOpen}
        onClose={() => setIsPanelOpen(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
