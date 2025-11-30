import { http, HttpResponse } from 'msw';

export const handlers = [
  http.get('/api/clubs', () => {
    return HttpResponse.json([
      {"id":"winc","name":"WinC","members":["Alice","Bob","Hello"]},
      {"id":"techatnyu","name":"tech@nyu","members":["Bob","Carol"]},
      {"id":"bugsatnyu","name":"BUGS@NYU","members":["Carol","Dave"]},
      {"id":"acm","name":"ACM","members":["Eve"]}
    ])
  }),
  http.post('/api/clubs/winc', async ({ request }) => {
    const body = await request.json(); 
    const name = body.name

    return HttpResponse.json({
      "success": true,
      "error": null,
      "club": {
        "id": "winc",
        "name": "WinC",
        "members": [ "Alice", "Bob", "Hello", name ]
      }
    })
  })
]
