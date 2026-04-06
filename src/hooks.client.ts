import type { HandleClientError } from '@sveltejs/kit';

export const handleError: HandleClientError = ({ error }) => {
  console.error('Unhandled error:', error);
  return {
    message: 'Something went wrong. Please try again.',
  };
};
