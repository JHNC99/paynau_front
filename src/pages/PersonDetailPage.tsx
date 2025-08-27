import { useParams } from "react-router-dom";

export default function PersonDetailPage() {
  const { id } = useParams<{ id: string }>();

  return <h1>Detalle de persona con ID: {id}</h1>;
}

