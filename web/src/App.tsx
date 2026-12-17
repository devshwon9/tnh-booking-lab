import { useEffect, useState } from 'react';
import { cancelReservation, fetchReservations, Reservation } from './api';
import { ReservationRow } from './components/ReservationRow';
import { messages } from './copy/messages';

export function App() {
  const [rows, setRows] = useState<Reservation[]>([]);
  const [notice, setNotice] = useState<string>('');

  const load = () => fetchReservations().then(setRows).catch((e) => setNotice(String(e.message)));
  useEffect(() => {
    load();
  }, []);

  const onCancel = async (id: string) => {
    const result = await cancelReservation(id);
    setNotice(result.ok ? messages.cancelDone : messages.errors[result.code] ?? messages.errors.UNKNOWN);
    load();
  };

  return (
    <main>
      <h1>{messages.title}</h1>
      <p className="guide">{messages.cancelGuide}</p>
      {notice && <p role="status">{notice}</p>}
      <table>
        <thead>
          <tr><th>진료 시각</th><th>환자</th><th>병원 · 의사</th><th>상태</th><th></th></tr>
        </thead>
        <tbody>
          {rows.map((r) => <ReservationRow key={r.id} reservation={r} onCancel={onCancel} />)}
        </tbody>
      </table>
    </main>
  );
}
