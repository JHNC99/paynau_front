export interface Gender {
  id: number;
  name: string;
}

export interface ClientRequest {
  id?: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  birth_date: string;
  gender_id: number;
  address: string;
}

export interface Client {
    id?: string;
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    birth_date: string;
    gender: Gender;
    address: string;
  }
  
  export interface ClientsState {
    clients: Client[];
    genders: Gender[];
    loading: boolean;
    error: string | null;
  }
  