import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 5,
  duration: '10s',
  thresholds: {
    checks: ['rate==1.0'],
    http_req_failed: ['rate==0.0'],
    http_req_duration: ['p(95)<1500'],
  },
};

export default function () {
  // Твоя ссылка уже вставлена сюда:
  const res = http.get('https://samanamak.github.io/coffee-calc/');

  check(res, {
    'статус ответа 200 OK': (r) => r.status === 200,
    'тип контента text/html': (r) =>
      (r.headers['Content-Type'] || r.headers['content-type'] || '').includes('text/html'),
    'есть заголовок Калькулятор кофейни': (r) =>
      r.body.includes('Калькулятор кофейни'),
    'есть поле ввода quantity': (r) =>
      r.body.includes('id="quantity"'),
    'есть кнопка Рассчитать стоимость заказа': (r) =>
      r.body.includes('Рассчитать стоимость заказа'),
  });

  sleep(1);
}
