import type { sessionSchema } from '@/schemas';
import { redirect } from '@tanstack/react-router';

/**
 * Check if user has a specific permission
 * @param session - User session object
 * @param permission - Permission string in format "resource.action"
 * @returns boolean indicating if user has the permission
 */
export function hasPermission(
	session: sessionSchema.Session | null,
	permission: string,
): boolean {
	if (!session?.user?.role?.permissions) {
		return false;
	}

	return session.user.role.permissions.includes(permission);
}

/**
 * Check if user has any of the specified permissions
 * @param session - User session object
 * @param permissions - Array of permission strings
 * @returns boolean indicating if user has any of the permissions
 */
export function hasAnyPermission(
	session: sessionSchema.Session | null,
	permissions: string[],
): boolean {
	if (!session?.user?.role?.permissions) {
		return false;
	}

	return permissions.some((permission) =>
		session.user!.role!.permissions.includes(permission),
	);
}

/**
 * Check if user has all of the specified permissions
 * @param session - User session object
 * @param permissions - Array of permission strings
 * @returns boolean indicating if user has all of the permissions
 */
export function hasAllPermissions(
	session: sessionSchema.Session | null,
	permissions: string[],
): boolean {
	if (!session?.user?.role?.permissions) {
		return false;
	}

	return permissions.every((permission) =>
		session.user!.role!.permissions.includes(permission),
	);
}

/**
 * Require a specific permission, redirect to forbidden if not present
 * @param session - User session object
 * @param permission - Permission string in format "resource.action"
 * @throws redirect to /forbidden if permission not found
 */
export function requirePermission(
	session: sessionSchema.Session | null,
	permission: string,
): void {
	if (!hasPermission(session, permission)) {
		throw redirect({ to: '/forbidden' });
	}
}

/**
 * Require any of the specified permissions, redirect to forbidden if none present
 * @param session - User session object
 * @param permissions - Array of permission strings
 * @throws redirect to /forbidden if no permissions found
 */
export function requireAnyPermission(
	session: sessionSchema.Session | null,
	permissions: string[],
): void {
	if (!hasAnyPermission(session, permissions)) {
		throw redirect({ to: '/forbidden' });
	}
}

/**
 * Require all of the specified permissions, redirect to forbidden if any missing
 * @param session - User session object
 * @param permissions - Array of permission strings
 * @throws redirect to /forbidden if any permission missing
 */
export function requireAllPermissions(
	session: sessionSchema.Session | null,
	permissions: string[],
): void {
	if (!hasAllPermissions(session, permissions)) {
		throw redirect({ to: '/forbidden' });
	}
}
