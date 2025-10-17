import type { Executor } from '../db';
import * as userSchema from '../schemas/user';

const roles = [
  { id: 1, name: 'Super Admin' },
];

export async function insertRoles(tx: Executor) {
  try {
    console.log('Insert roles...');

    await tx
      .insert(userSchema.roles)
      .values(roles)
      .onConflictDoNothing();
  
    console.log('Insert roles successfully');
    
  } catch(e) {
    console.error('Failed to roles permissions', e);
  }
};

export async function insertUserRoles(tx: Executor) {
  try {
    console.log('Insert user roles...');

    const userRoles = [
      {
        userId: 1,
        roleId: 1
      }
    ]

    await tx
      .insert(userSchema.userRoles)
      .values(userRoles)
      .onConflictDoNothing();

    console.log('Insert user roles successfully');
    
  } catch(e) {
    console.error('Failed to user roles permissions', e);
  }
};