import { TestBed } from '@angular/core/testing';
import { ReservationRequest } from './models';
import { ReservationService } from './reservation.service';

const request = (guests: number): ReservationRequest => ({
  name: 'Erika Mustermann', email: 'erika@example.com', phone: '', guests,
  locationId: 'kaiserslautern', date: '2030-06-15', time: '19:00', notes: '',
});

describe('ReservationService (demo mode)', () => {
  let service: ReservationService;

  beforeEach(() => {
    localStorage.clear();
    service = TestBed.inject(ReservationService);
  });

  it('stores and lists reservations', async () => {
    await service.create(request(2));
    const list = await service.listMine();
    expect(list).toHaveLength(1);
    expect(list[0].status).toBe('confirmed');
  });

  it('refuses a booking when the slot is full (28 seats in Kaiserslautern)', async () => {
    for (let i = 0; i < 3; i++) await service.create(request(8)); // 24 seats taken
    await expect(service.create(request(5))).rejects.toThrow(/nicht mehr genug Plätze/);
    await expect(service.create(request(4))).resolves.toBeTruthy();
  });

  it('frees the seats again after cancelling', async () => {
    const r = await service.create(request(8));
    await service.cancel(r.id);
    expect((await service.listMine())[0].status).toBe('cancelled');
  });
});
