import type { Client, ClientRequest } from "../features/clients/types";

const API_URL = import.meta.env.VITE_BASE_URL;

export async function getClients(): Promise<Client[]> {
    const res = await fetch(`${API_URL}/clients`);
    if (!res.ok) throw new Error("Error fetching persons");
    return res.json();
  }
  
  export async function getClient(id: string): Promise<Client> {
    const res = await fetch(`${API_URL}/clients/${id}`);
    if (!res.ok) throw new Error("Error fetching person");
    return res.json();
  }

  export async function getGender() {
    const res = await fetch(`${API_URL}/clients/gender/list`);
    if (!res.ok) throw new Error("Error fetching catalog");
    return res.json();
  }
  
  export async function createClient(person: ClientRequest): Promise<Client> {
    const res = await fetch(`${API_URL}/clients`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(person),
    });
    if (!res.ok) throw new Error("Error creating person");
    return res.json();
  }
  
  export async function updateClient(person: ClientRequest): Promise<Client> {
    const { id, ...rest } = person;
    const res = await fetch(`${API_URL}/clients/${person.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(rest),
    });
    if (!res.ok) throw new Error("Error updating person");
    return res.json();
  }
  
  export async function deleteClient(id: string): Promise<void> {
    const res = await fetch(`${API_URL}/clients/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Error deleting person");
  }
