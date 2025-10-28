export const jwtConstants = {
  secret: process.env.JWT_SECRET || 'no-utilizar-en-produccion-cambiar-por-env',
  expiresIn: process.env.JWT_EXPIRES_IN || '1d',
};
