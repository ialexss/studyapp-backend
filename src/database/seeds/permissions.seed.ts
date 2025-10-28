export const permissionsSeed = [
  // Permisos de Usuarios
  {
    name: 'users:create',
    description: 'Crear usuarios en el sistema',
    resource: 'users',
    action: 'create',
  },
  {
    name: 'users:read',
    description: 'Leer y listar usuarios',
    resource: 'users',
    action: 'read',
  },
  {
    name: 'users:update',
    description: 'Actualizar información de usuarios',
    resource: 'users',
    action: 'update',
  },
  {
    name: 'users:delete',
    description: 'Eliminar usuarios del sistema',
    resource: 'users',
    action: 'delete',
  },

  // Permisos de Roles
  {
    name: 'roles:create',
    description: 'Crear nuevos roles',
    resource: 'roles',
    action: 'create',
  },
  {
    name: 'roles:read',
    description: 'Leer y listar roles',
    resource: 'roles',
    action: 'read',
  },
  {
    name: 'roles:update',
    description: 'Actualizar roles existentes',
    resource: 'roles',
    action: 'update',
  },
  {
    name: 'roles:delete',
    description: 'Eliminar roles del sistema',
    resource: 'roles',
    action: 'delete',
  },

  // Permisos de Permisos
  {
    name: 'permissions:create',
    description: 'Crear nuevos permisos',
    resource: 'permissions',
    action: 'create',
  },
  {
    name: 'permissions:read',
    description: 'Leer y listar permisos',
    resource: 'permissions',
    action: 'read',
  },
  {
    name: 'permissions:update',
    description: 'Actualizar permisos existentes',
    resource: 'permissions',
    action: 'update',
  },
  {
    name: 'permissions:delete',
    description: 'Eliminar permisos del sistema',
    resource: 'permissions',
    action: 'delete',
  },
];

