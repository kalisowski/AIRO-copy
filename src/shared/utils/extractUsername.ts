/**
 * Gets the username from user email
 * @param email - The user email
 * @returns The username with added @ sign
 */
export const extractUsername = (email: string) => {
  const username = email.split('@')[0] ?? 'username';

  return `@${username}`;
};
