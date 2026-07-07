import { login } from './controllers/authController.js';

const req = {
  body: {
    username: 'nat2',
    password: '1234',
  },
};

const res = {
  statusCode: 200,
  status(code) {
    this.statusCode = code;
    return this;
  },
  json(payload) {
    console.log('RES STATUS', this.statusCode);
    console.log(JSON.stringify(payload, null, 2));
  },
};

(async () => {
  await login(req, res);
})();
