import { http, HttpResponse } from 'msw';
import { store } from './store';

let perIdStatus = {};

export const setPatchStatus = (id, status) => {
  perIdStatus[id] = status;
};

export const resetPatchStatus = () => {
  perIdStatus = {};
};

export const handlers = [
  http.get('/api/notes', () => HttpResponse.json({ notes: store.list() })),
  http.patch('/api/notes/:id', async ({ params, request }) => {
    const id = params.id;
    const status = perIdStatus[id];
    if (status && status >= 400) {
      return new HttpResponse(null, { status });
    }
    const body = await request.json();
    const next = store.patch(id, body);
    if (next === null) return new HttpResponse(null, { status: 404 });
    return HttpResponse.json(next);
  }),
];
