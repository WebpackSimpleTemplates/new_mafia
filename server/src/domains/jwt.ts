import { sign, verify } from 'jsonwebtoken';

export const createJwt = (data: any) => new Promise<string>((res, rej) => {
  sign(data, process.env.JWT_KEY, (err, token) => {
    if (err) {
      rej(err);
    } else {
      res(token);
    }
  })
});

export const parseJwt = <T = any>(token: string) => new Promise<T>((res, rej) => {
  verify(token, process.env.JWT_KEY, (err, data) => {
    if (err) {
      rej(err);
    } else {
      res(data as any);
    }
  });
})