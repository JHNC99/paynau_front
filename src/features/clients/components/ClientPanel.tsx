import { useEffect, useState } from "react";
import type { Client, ClientRequest } from "../types";
import { useAppSelector } from "../../../app/hooks";

interface ClientPanelProps {
  client?: Client; // undefined si es creación
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (client: ClientRequest) => void;
}

export default function ClientPanel({
  client,
  isOpen,
  onClose,
  onSubmit,
}: ClientPanelProps) {
  const genders = useAppSelector((state) => state.clients.genders);
  const [firstName, setFirstName] = useState(client?.first_name || "");
  const [lastName, setLastName] = useState(client?.last_name || "");
  const [email, setEmail] = useState(client?.email || "");
  const [phone, setPhone] = useState(client?.phone || "");
  const [birthDate, setBirthDate] = useState(client?.birth_date || "");
  const [gender, setGender] = useState<number>(
    client?.gender.id || 1
  );
  const [address, setAddress] = useState(client?.address || "");

  const [errors, setErrors] = useState<{
    first_name?: string;
    last_name?: string;
    email?: string;
    phone?: string;
    birth_date?: string;
    address?: string;
  }>({});

  // Cuando cambie `client` (editar otra clienta), actualizamos los inputs
  useEffect(() => {
    setFirstName(client?.first_name || "");
    setLastName(client?.last_name || "");
    setEmail(client?.email || "");
    setPhone(client?.phone || "");
    setBirthDate(client?.birth_date || "");
    setGender(client?.gender.id || 1);
    setAddress(client?.address || "");
  }, [client]);

  const validate = () => {
    const newErrors: typeof errors = {};

    if (!firstName.trim()) newErrors.first_name = "El nombre es obligatorio";
    if (!lastName.trim()) newErrors.last_name = "El apellido es obligatorio";
    if (!email.trim()) newErrors.email = "El email es obligatorio";
    else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email))
      newErrors.email = "El email no tiene un formato válido";

    if (!phone.trim()) newErrors.phone = "El teléfono es obligatorio";
    else if (!/^\d{10}$/.test(phone.replace(/\D/g, "")))
      newErrors.phone = "El teléfono debe tener 10 dígitos";

    if (!birthDate.trim())
      newErrors.birth_date = "La fecha de nacimiento es obligatoria";
    if (!address.trim()) newErrors.address = "La dirección es obligatoria";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return; // valida campos

    const newClient: ClientRequest = {
      first_name: firstName,
      last_name: lastName,
      email,
      phone,
      birth_date: birthDate,
      gender_id: gender,
      address,
    };

    if (client?.id) {
      newClient.id = client?.id
    }

    onSubmit(newClient); 
    onClose();
  };

  return (
    <>
        {
            isOpen && (
                <div
                  className="absolute inset-0 bg-black opacity-40"
                  onClick={onClose}
                />
            )
        }

      <div
        className={`fixed top-0 right-0 h-full w-96 bg-white text-black shadow-lg transform transition-transform
                ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <form
          className="flex flex-col justify-between px-6 py-10 h-full"
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
        >
          <div className="flex flex-col space-y-4">
            <h2 className="text-xl font-bold">
              {client ? "Editar Cliente" : "Crear Cliente"}
            </h2>

            {/* Nombre */}
            <div>
              <label
                htmlFor="first_name"
                className="block text-sm font-medium mb-1 text-gray-700"
              >
                Nombre
              </label>
              <input
                id="first_name"
                name="first_name"
                type="text"
                placeholder="Juan"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="border border-gray-300 px-3 py-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[#00e5bf] focus:border-transparent transition"
              />
              {errors.first_name && (
                <p className="text-red-500 text-sm">{errors.first_name}</p>
              )}
            </div>

            {/* Apellido */}
            <div>
              <label
                htmlFor="last_name"
                className="block text-sm font-medium mb-1 text-gray-700"
              >
                Apellido
              </label>
              <input
                id="last_name"
                name="last_name"
                type="text"
                placeholder="Pérez"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="border border-gray-300 px-3 py-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[#00e5bf] focus:border-transparent transition"
              />
              {errors.last_name && (
                <p className="text-red-500 text-sm">{errors.last_name}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-1 text-gray-700">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="tu@correo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border border-gray-300 px-3 py-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[#00e5bf] focus:border-transparent transition"
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email}</p>
              )}
            </div>

            {/* Teléfono */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium mb-1 text-gray-700">
                Teléfono
              </label>
              <input
                id="phone"
                name="phone"
                type="text"
                placeholder="123 456 7890"
                value={phone}
                pattern="[0-9]{10}"
                onChange={(e) => setPhone(e.target.value)}
                className="border border-gray-300 px-3 py-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[#00e5bf] focus:border-transparent transition"
              />
              {errors.phone && (
                <p className="text-red-500 text-sm">{errors.phone}</p>
              )}
            </div>

            {/* Fecha de nacimiento */}
            <div>
              <label
                htmlFor="birth_date"
                className="block text-sm font-medium mb-1 text-gray-700"
              >
                Fecha de nacimiento
              </label>
              <input
                id="birth_date"
                name="birth_date"
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="border border-gray-300 px-3 py-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[#00e5bf] focus:border-transparent transition"
              />
            </div>

            {/* Género */}
            <div>
              <label
                htmlFor="gender"
                className="block text-sm font-medium mb-1 text-gray-700"
              >
                Género
              </label>
              <select
                id="gender"
                name="gender"
                value={gender}
                onChange={(e) =>
                  setGender(Number(e.target.value) as number)
                }
                className="border border-gray-300 px-3 py-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[#00e5bf] focus:border-transparent transition"
              >
                {
                  genders.map(gender => (
                    <option key={gender.id} value={gender.id}>{gender.name}</option>
                  ))
                }
              </select>
            </div>

            {/* Dirección */}
            <div>
              <label
                htmlFor="address"
                className="block text-sm font-medium mb-1 text-gray-700"
              >
                Dirección
              </label>
              <input
                id="address"
                name="address"
                type="text"
                placeholder="Calle, número y colonia"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="border border-gray-300 px-3 py-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[#00e5bf] focus:border-transparent transition"
              />
              {errors.address && (
                <p className="text-red-500 text-sm">{errors.address}</p>
              )}
            </div>
          </div>

          {/* Botones */}
          <div className="flex justify-between gap-2 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="py-2 w-1/2 rounded-4xl border hover:text-red-500 cursor-pointer font-semibold h-12 px-12 transition-colors"
            >
              CERRAR
            </button>
            <button
              type="submit"
              className="py-2 w-1/2 rounded-4xl bg-gradient-to-r from-[#00e5bf] to-[#30da55] text-white cursor-pointer font-semibold h-12 px-12 flex justify-center items-center"
            >
              {client ? "ACTUALIZAR" : "CREAR"}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
