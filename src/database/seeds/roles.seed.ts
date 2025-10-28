export const rolesSeed = [
  {
    name: 'admin',
    description: 'Administrador del sistema con acceso total',
    permissions: [
      'users:create',
      'users:read',
      'users:update',
      'users:delete',
      'roles:create',
      'roles:read',
      'roles:update',
      'roles:delete',
      'permissions:create',
      'permissions:read',
      'permissions:update',
      'permissions:delete',
    ],
  },
  {
    name: 'moderator',
    description: 'Moderador con permisos de lectura y actualización',
    permissions: [
      'users:read',
      'users:update',
      'roles:read',
      'roles:update',
      'permissions:read',
      'permissions:update',
    ],
  },
  {
    name: 'user',
    description: 'Usuario regular con permisos de solo lectura',
    permissions: ['users:read', 'roles:read', 'permissions:read'],
  },
];

