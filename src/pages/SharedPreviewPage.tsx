import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import { loadSharedBiodata } from '../hooks/Usesharelink';

export default function SharedPreviewPage() {

  const { id } = useParams();

  const [biodata, setBiodata] = useState<any>(null);

  useEffect(() => {

    async function fetchData() {

      if (!id) return;

      const data = await loadSharedBiodata(id);

      setBiodata(data);
    }

    fetchData();

  }, [id]);

  if (!biodata) {
    return <div>Loading...</div>;
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>{biodata.fullName}</h1>
      <p>{biodata.occupation}</p>
    </div>
  );
}