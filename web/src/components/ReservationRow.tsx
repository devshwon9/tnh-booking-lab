import { Reservation } from '../api';
import { messages } from '../copy/messages';

function hoursLeft(slot: string): number {
  return (new Date(slot).getTime() - Date.now()) / 3_600_000;
}

interface Props {
  reservation: Reservation;
  onCancel: (id: string) => void;
}

export function ReservationRow({ reservation: r, onCancel }: Props) {
  const canCancel = r.status === 'BOOKED' && hoursLeft(r.slot) >= 24;
  return (
    <tr data-testid={`row-${r.id}`}>
      <td>{r.slot.replace('T', ' ')}</td>
      <td>{r.patientName}</td>
      <td>{r.clinic} · {r.doctor}</td>
      <td>{messages.status[r.status]}</td>
      <td>
        {canCancel && (
          <button type="button" onClick={() => onCancel(r.id)}>
            {messages.cancelButton}
          </button>
        )}
      </td>
    </tr>
  );
}
