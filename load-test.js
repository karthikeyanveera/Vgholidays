import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  stages: [
    { duration: "10s", target: 25 },
    { duration: "20s", target: 100 },
    { duration: "10s", target: 0 },
  ],
  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: ["p(95)<800"],
  },
};

export default function () {
  const home = http.get("http://localhost:3000/");
  check(home, { "home 200": (r) => r.status === 200 });

  const login = http.get("http://localhost:3000/login");
  check(login, { "login 200": (r) => r.status === 200 });

  const me = http.get("http://localhost:3000/api/auth/me");
  check(me, { "auth/me 200": (r) => r.status === 200 });

  sleep(1);
}
